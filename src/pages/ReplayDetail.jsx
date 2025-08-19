import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import MusicCard from "../components/MusicCard";
import { getAllDateStrings } from '../utils/dateUtils';
import { motion, AnimatePresence } from 'framer-motion';

// ⏱ 초를 "분 초" 형식으로 변환
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}분 ${secs}초`;
}

function ReplayDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const audioRef = useRef(null);
    const [audioSrc, setAudioSrc] = useState("");
    const [jsonData, setJsonData] = useState([]);
    const [currentTime, setCurrentTime] = useState(0);
    const [selectedTag, setSelectedTag] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [playbackRate, setPlaybackRate] = useState(1);
    const [loopClipIdx, setLoopClipIdx] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const dates = await getAllDateStrings();
                let targetDate = null;
                if (/^\d+$/.test(id)) {
                    // id가 숫자라면 인덱스(1부터 시작)
                    const idx = parseInt(id, 10) - 1;
                    if (dates[idx]) targetDate = dates[idx];
                } else if (dates.includes(id)) {
                    // id가 날짜 문자열이면 그대로 사용
                    targetDate = id;
                }
                if (!targetDate) {
                    throw new Error("잘못된 날짜 ID입니다.");
                }
                setAudioSrc(`/audio/${targetDate}.mp3`);
                const jsonResponse = await fetch(`/data/${targetDate}.json`);
                if (!jsonResponse.ok) {
                    throw new Error("데이터를 불러올 수 없습니다.");
                }
                const data = await jsonResponse.json();
                setJsonData(Array.isArray(data) ? data : []);
                setIsLoading(false);
            } catch (err) {
                setError(err.message);
                setIsLoading(false);
            }
        };
        loadData();
    }, [id, navigate]);

    useEffect(() => {
        const interval = setInterval(() => {
            if (audioRef.current) {
                setCurrentTime(audioRef.current.currentTime);
            }
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    // 오디오 속도 조절
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.playbackRate = playbackRate;
        }
    }, [playbackRate]);

    // 구간 반복
    useEffect(() => {
        if (loopClipIdx === null) return;
        const onTimeUpdate = () => {
            const clip = jsonData[loopClipIdx];
            if (!clip || !audioRef.current) return;
            if (audioRef.current.currentTime >= clip.end) {
                audioRef.current.currentTime = clip.start;
                audioRef.current.play();
            }
        };
        const audio = audioRef.current;
        if (audio) audio.addEventListener('timeupdate', onTimeUpdate);
        return () => { if (audio) audio.removeEventListener('timeupdate', onTimeUpdate); };
    }, [loopClipIdx, jsonData]);

    const handlePlayFrom = (start) => {
        if (audioRef.current) {
            audioRef.current.currentTime = start;
            audioRef.current.play().catch(err => {
                console.error("재생 중 오류 발생:", err);
                setError("오디오 재생 중 오류가 발생했습니다.");
            });
        }
    };

    const isActiveSegment = (clip) =>
        currentTime >= clip.start && currentTime < clip.end;

    const handleTagClick = (tag) => {
        setSelectedTag((prev) => (prev === tag ? null : tag));
    };

    const filteredData = selectedTag
        ? jsonData.filter((clip) => clip.tags?.includes(selectedTag))
        : jsonData;

    // 클립별 현재 재생 중 여부
    const getActiveClipIndex = () => {
        return jsonData.findIndex(clip => currentTime >= clip.start && currentTime < clip.end);
    };
    const activeClipIdx = getActiveClipIndex();

    // 현재 재생 중인 클립이 맨 위로 오도록 정렬
    let sortedClips = [...jsonData];
    if (activeClipIdx > -1) {
        const [activeClip] = sortedClips.splice(activeClipIdx, 1);
        sortedClips.unshift(activeClip);
    }

    // 플레이리스트 각 버튼에 ref 연결
    const playlistRefs = useRef([]);
    useEffect(() => {
        if (activeClipIdx > -1 && playlistRefs.current[activeClipIdx]) {
            playlistRefs.current[activeClipIdx].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, [activeClipIdx]);

    if (error) {
        return (
            <div className="bg-black text-white min-h-screen px-4 py-8">
                <Navbar />
                <div className="max-w-4xl mx-auto mt-8 p-4 bg-red-900/50 rounded-lg">
                    <h2 className="text-xl font-bold mb-2">❌ 오류 발생</h2>
                    <p>{error}</p>
                    <button
                        onClick={() => navigate('/replay')}
                        className="mt-4 px-4 py-2 bg-white text-black rounded hover:bg-gray-200"
                    >
                        목록으로 돌아가기
                    </button>
                </div>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="bg-black text-white min-h-screen px-4 py-8">
                <Navbar />
                <div className="flex items-center justify-center h-[60vh]">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-400"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-black text-white min-h-screen px-4 py-8">
            <Navbar />
            <div className="flex flex-col md:flex-row gap-8 max-w-7xl mx-auto">
                {/* 왼쪽: 재생바 + 클립 카드 */}
                <div className="flex-1 min-w-0">
                    {/* 오디오 플레이어 + 클립 구간 표시 + 속도조절 */}
                    {audioSrc && (
                        <div className="mb-6 sticky top-0 bg-black/90 p-4 rounded-lg shadow-lg z-10">
                            <audio
                                ref={audioRef}
                                controls
                                className="w-full rounded shadow"
                                onError={() => setError("오디오 파일을 불러올 수 없습니다.")}
                            >
                                <source src={audioSrc} type="audio/mp3" />
                                브라우저가 오디오를 지원하지 않습니다.
                            </audio>
                            {/* 클립 구간 표시 바 제거됨 */}
                            {/* 재생 속도 조절 */}
                            <div className="flex gap-2 mt-2 items-center">
                                <span className="text-xs text-gray-400">재생 속도:</span>
                                {[1, 1.25, 1.5, 2].map(rate => (
                                    <button
                                        key={rate}
                                        onClick={() => setPlaybackRate(rate)}
                                        className={`px-2 py-1 rounded ${playbackRate === rate ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-300'} text-xs`}
                                    >
                                        {rate}x
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    {/* 클립 카드 리스트 */}
                    <div className="flex flex-col gap-6">
                        <AnimatePresence initial={false}>
                        {sortedClips.map((clip, i) => (
                            <motion.div
                                key={clip.id}
                                layout
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -30 }}
                                transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                                className={
                                    i === 0 && activeClipIdx > -1
                                        ? "ring-4 ring-blue-400 rounded-2xl bg-blue-900/30 shadow-2xl p-4 my-2 border-2 border-blue-300"
                                        : "bg-gray-800/60 rounded-xl p-2 my-2"
                                }
                            >
                                <div
                                    className="cursor-pointer"
                                    onClick={() => handlePlayFrom(clip.start)}
                                >
                                    <div className="text-lg font-semibold text-blue-400 flex items-center gap-2">
                                        {i === 0 && activeClipIdx > -1 && <span>🎶</span>}
                                        ⏱ {formatTime(clip.start)} ~ {formatTime(clip.end)}
                                        <button
                                            onClick={e => { e.stopPropagation(); setLoopClipIdx(loopClipIdx === jsonData.indexOf(clip) ? null : jsonData.indexOf(clip)); }}
                                            className={`ml-3 px-2 py-1 rounded text-xs border ${loopClipIdx === jsonData.indexOf(clip) ? 'bg-blue-500 text-white border-blue-400' : 'bg-gray-700 text-gray-300 border-gray-500'}`}
                                        >
                                            {loopClipIdx === jsonData.indexOf(clip) ? '구간 반복 중' : '구간 반복'}
                                        </button>
                                    </div>
                                    <h3 className="text-xl font-semibold mt-2 text-yellow-400">
                                        {clip.title}
                                    </h3>
                                    <p className="mt-3 text-sm md:text-base text-gray-300">
                                        {clip.summary}
                                    </p>
                                    {clip.music && clip.music.length > 0 && (
                                        <div className="mt-4">
                                            <h4 className="font-bold mb-2 text-blue-300">🎵 음악 소개</h4>
                                            <div className="grid gap-2">
                                                {clip.music.map((m, j) => (
                                                    <MusicCard key={j} title={m.title} artist={m.artist} />
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    {clip.story && (
                                        <p className="text-sm mt-3 text-gray-300">
                                            🧏 사연: {clip.story}
                                        </p>
                                    )}
                                    {clip.ad && (
                                        <p className="text-sm mt-2 text-gray-300">
                                            📢 광고: {clip.ad}
                                        </p>
                                    )}
                                    {clip.tags && clip.tags.length > 0 && (
                                        <div className="text-sm text-blue-300 mt-3 flex flex-wrap gap-2">
                                            {clip.tags.map((tag, idx) => (
                                                <span key={idx} className="px-2 py-1 rounded border border-blue-400">
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                        </AnimatePresence>
                    </div>
                </div>
                {/* 오른쪽: 플레이리스트 */}
                <div className="w-full md:w-80 flex-shrink-0 flex flex-col border-l border-gray-700 pl-6">
                    <h3 className="text-lg font-bold mb-4">플레이리스트</h3>
                    <div className="flex flex-col gap-2 overflow-y-auto max-h-[70vh]">
                        {jsonData.map((clip, i) => (
                            <button
                                key={i}
                                ref={el => playlistRefs.current[i] = el}
                                onClick={() => handlePlayFrom(clip.start)}
                                className={`flex flex-col items-start px-3 py-2 rounded-lg text-left transition-colors duration-150 ${activeClipIdx === i ? "bg-blue-700/80 text-white" : "bg-gray-800/80 hover:bg-gray-700/80 text-gray-200"}`}
                            >
                                <span className="font-semibold truncate">{clip.title}</span>
                                <span className="text-xs text-gray-400">{formatTime(clip.start)} ~ {formatTime(clip.end)}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ReplayDetail;
