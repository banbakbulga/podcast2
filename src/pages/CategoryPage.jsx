import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { usePlaylist } from '../context/PlaylistContext';
import MusicCard from '../components/MusicCard';
import MovieInfo from '../components/MovieInfo';
import ClipCard from '../components/ClipCard';
import FavoriteMusicButton from '../components/FavoriteMusicButton';
import PlaylistModal from '../components/PlaylistModal';
import { useAuth } from '../context/AuthContext';
import * as playlistApi from '../utils/playlistApi';
import { getAllDateStrings } from '../utils/dateUtils';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FaCalendarAlt } from 'react-icons/fa';

const categoryInfo = {
    recommended: {
        title: '영화 음악',
        icon: '🎵',
        description: '영화 음악을 만나보세요',
        color: 'from-purple-500 to-pink-500',
        filter: (clip) => clip.tags?.includes('OST')
    },
    movies: {
        title: '영화',
        icon: '🎬',
        description: '영화 관련 클립 모음',
        color: 'from-blue-500 to-teal-500',
        filter: (clip) => clip.tags?.includes('영화')
    },
    opening: {
        title: '오프닝',
        icon: '🎤',
        description: '프로그램 오프닝 모음',
        color: 'from-green-500 to-emerald-500',
        filter: (clip) => clip.tags?.includes('오프닝')
    },
    stories: {
        title: '청취자 사연',
        icon: '📖',
        description: '감동적인 청취자 사연',
        color: 'from-yellow-500 to-orange-500',
        filter: (clip) => clip.tags?.includes('사연')
    },
    ads: {
        title: '광고',
        icon: '📢',
        description: '추억의 광고 모음',
        color: 'from-red-500 to-pink-500',
        filter: (clip) => clip.tags?.includes('광고')
    },
    replay: {
        title: '다시듣기',
        icon: '📅',
        description: '날짜별 방송 다시듣기',
        color: 'from-indigo-500 to-blue-500',
        filter: () => true
    }
};

function CategoryPage() {
    const { categoryId } = useParams();
    const navigate = useNavigate();
    const [clips, setClips] = useState([]);
    const { addToPlaylist, playAt, playlist } = usePlaylist();
    const category = categoryInfo[categoryId];
    const { user } = useAuth();
    const [playlists, setPlaylists] = useState([]);
    const [showPlaylistModal, setShowPlaylistModal] = useState(false);
    const [selectedClip, setSelectedClip] = useState(null);
    // 연/월/일 필터 관련 상태 제거
    // const [selectedYear, setSelectedYear] = useState('');
    // const [selectedMonth, setSelectedMonth] = useState('');
    // const [selectedDay, setSelectedDay] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [hoveredClipId, setHoveredClipId] = useState(null);
    const [selectedDate, setSelectedDate] = useState(null);
    const [showDatePicker, setShowDatePicker] = useState(false);

    const [allDates, setAllDates] = useState([]);
    useEffect(() => {
        async function fetchDates() {
            const dates = await getAllDateStrings();
            setAllDates(dates);
        }
        fetchDates();
    }, []);

    // 날짜 포맷 함수
    function formatDisplay(dateStr) {
        const year = dateStr.slice(0, 4);
        const month = dateStr.slice(4, 6);
        const day = dateStr.slice(6, 8);
        const week = ["일", "월", "화", "수", "목", "금", "토"];
        const d = new Date(`${year}-${month}-${day}`);
        return `${year}년 ${parseInt(month)}월 ${parseInt(day)}일(${week[d.getDay()]}요일)`;
    }

    // 전체 날짜 리스트 (리플레이와 동일)
    const dateList = allDates.map(date => ({ date, display: formatDisplay(date) }));

    // Group clips by year and month
    const groupedClips = useMemo(() => {
        const groups = {};
        clips.forEach(clip => {
            const date = new Date(clip.date.replace(/(\d{4})(\d{2})(\d{2})/, '$1-$2-$3'));
            const year = date.getFullYear();
            const month = date.getMonth() + 1;

            if (!groups[year]) {
                groups[year] = {};
            }
            if (!groups[year][month]) {
                groups[year][month] = [];
            }
            groups[year][month].push(clip);
        });
        return groups;
    }, [clips]);

    // 123~138줄: 연/월/일 관련 useMemo, 조건문, filter 등 완전히 삭제
    // 295, 304줄: .filter(([year]) => !selectedYear || year === selectedYear) 등 완전히 삭제

    // Filter clips based on search query만 남기고 연/월/일 필터 부분 삭제
    const filteredClips = useMemo(() => {
        let filtered = clips.filter(category.filter);
        if (selectedDate) {
            const y = selectedDate.getFullYear();
            const m = String(selectedDate.getMonth() + 1).padStart(2, '0');
            const d = String(selectedDate.getDate()).padStart(2, '0');
            const dateStr = `${y}${m}${d}`;
            filtered = filtered.filter(clip => clip.date.startsWith(dateStr));
        } else if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(
                clip => clip.title && clip.title.toLowerCase().includes(query)
            );
        }
        return filtered;
    }, [clips, searchQuery, selectedDate, category]);

    useEffect(() => {
        if (!category) return; // navigate('/') 제거, category 준비 후에만 fetchClips 실행

        const fetchClips = async () => {
            try {
                const allClips = [];
                const dates = dateList.map(d => d.date);

                for (let date of dates) {
                    try {
                        const res = await axios.get(`/data/${date}.json`);
                        const dateClips = res.data.map((clip) => ({
                            ...clip,
                            date,
                            id: `${date}-${clip.start}-${clip.end}`,
                            displayDate: dateList.find(d => d.date === date)?.display
                        }));
                        allClips.push(...dateClips);
                    } catch (e) {
                        continue;
                    }
                }
                const filteredByCategory = allClips.filter(category.filter);
                console.log('setClips filteredByCategory.length:', filteredByCategory.length);
                setClips(filteredByCategory);
            } catch (err) {
                console.error("Error loading clips:", err);
            }
        };

        fetchClips();
    }, [categoryId, category, dateList]);

    useEffect(() => {
        if (!user) return;
        playlistApi.getPlaylists(user.id).then(setPlaylists);
    }, [user]);

    const handlePlayNow = (clip) => {
        addToPlaylist(clip);
        setTimeout(() => {
            playAt(playlist.length);
        }, 0);
    };

    // 플레이리스트 추가 핸들러
    const handleAddToPlaylist = (clip) => {
        setSelectedClip(clip);
        setShowPlaylistModal(true);
    };

    // 모달에서 실제 추가 처리
    const handlePlaylistAdd = async (playlistId, newName) => {
        if (!user) return;
        let targetId = playlistId;
        let updatedPlaylists = [...playlists];
        if (newName) {
            // 새 플레이리스트 생성
            const newPl = await playlistApi.createPlaylist(user.id, newName);
            targetId = newPl._id;
            updatedPlaylists.push(newPl);
        }
        // 해당 플레이리스트에 clip 추가 (중복 방지)
        const clip = selectedClip;
        await playlistApi.addClipToPlaylist(user.id, targetId, clip);
        // 최신 목록 다시 불러오기
        const fresh = await playlistApi.getPlaylists(user.id);
        setPlaylists(fresh);
        setShowPlaylistModal(false);
        setSelectedClip(null);
    };

    const handleDateChange = (date) => {
        setSelectedDate(date);
        setSearchQuery(''); // 날짜 선택 시 검색어 초기화
        setShowDatePicker(false);
    };

    if (!category) return <div>로딩 중...</div>;

    const groupByYearMonth = (clips) => {
        const groups = {};
        clips.forEach(clip => {
            const date = new Date(clip.date.replace(/(\d{4})(\d{2})(\d{2})/, '$1-$2-$3'));
            const year = date.getFullYear();
            const month = date.getMonth() + 1;
            if (!groups[year]) groups[year] = {};
            if (!groups[year][month]) groups[year][month] = [];
            groups[year][month].push(clip);
        });
        return groups;
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
            <Navbar />

            <header className={`bg-gradient-to-r ${category.color} p-8 relative`}>
                <button
                    onClick={() => navigate('/')}
                    className="absolute top-4 left-4 text-white hover:text-gray-200"
                >
                    ← 뒤로가기
                </button>
                <div className="max-w-4xl mx-auto pt-8">
                    <div className="flex items-center gap-4 mb-4">
                        <span className="text-4xl">{category.icon}</span>
                        <h1 className="text-3xl font-bold">{category.title}</h1>
                    </div>
                    <p className="text-lg opacity-90">{category.description}</p>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* Search & Date Section */}
                <div className="mb-8 flex flex-col md:flex-row gap-4 items-center">
                    <input
                        type="text"
                        placeholder="제목이나 태그로 검색..."
                        value={searchQuery}
                        onChange={(e) => { setSearchQuery(e.target.value); setSelectedDate(null); }}
                        className="flex-1 px-4 py-2 bg-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <div className="relative">
                        <button
                            className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg focus:outline-none"
                            onClick={() => setShowDatePicker(v => !v)}
                            title="날짜로 필터링"
                        >
                            <FaCalendarAlt />
                            날짜 선택
                        </button>
                        {showDatePicker && (
                            <div className="absolute left-0 mt-2 z-50">
                                <DatePicker
                                    selected={selectedDate}
                                    onChange={handleDateChange}
                                    inline
                                    calendarStartDay={0}
                                    dateFormat="yyyyMMdd"
                                    minDate={new Date(1992, 10, 1)}
                                    maxDate={new Date()}
                                    showMonthDropdown
                                    showYearDropdown
                                    dropdownMode="select"
                                    openToDate={new Date(1992, 10, 1)}
                                />
                            </div>
                        )}
                    </div>
                </div>

                {filteredClips.length === 0 && (
                    <p className="text-gray-400 text-center mt-4">
                        검색 결과가 없습니다.
                    </p>
                )}

                <div className="space-y-12">
                    {Object.entries(groupByYearMonth(filteredClips))
                        .sort(([yearA], [yearB]) => parseInt(yearA) - parseInt(yearB)) // 연도 오름차순
                        .map(([year, months]) => (
                            <div key={year} className="relative">
                                <div className="sticky top-0 bg-gray-900/95 backdrop-blur-sm py-4 z-10">
                                    <h2 className="text-2xl font-bold text-white">{year}년</h2>
                                </div>
                                <div className="space-y-8 mt-4">
                                    {Object.entries(months)
                                        .sort(([monthA], [monthB]) => parseInt(monthA) - parseInt(monthB)) // 월 오름차순
                                        .map(([month, monthClips]) => (
                                            <div key={`${year}-${month}`} className="relative pl-8 border-l-2 border-gray-700">
                                                <div className="absolute -left-5 top-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center border-4 border-white shadow-lg z-10">
                                                    <span className="text-xs font-bold text-white drop-shadow-sm">{month}월</span>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
                                                    {monthClips
                                                        .sort((a, b) => a.date.localeCompare(b.date))
                                                        .map((clip) => (
                                                            <div
                                                                key={clip.id}
                                                                className="relative group flex flex-col w-full"
                                                                onMouseEnter={() => setHoveredClipId(clip.id)}
                                                                onMouseLeave={() => setHoveredClipId(null)}
                                                            >
                                                                <ClipCard
                                                                    clip={clip}
                                                                    onPlayNow={handlePlayNow}
                                                                    onAddToPlaylist={handleAddToPlaylist}
                                                                />
                                                                {/* Hover Info */}
                                                                {hoveredClipId === clip.id && (
                                                                    <div className="absolute left-0 right-0 top-full mt-2 z-20 pointer-events-none">
                                                                        {categoryId === 'movies' && (
                                                                            <MovieInfo movieTitle={clip.title.split(' - ')[0]} />
                                                                        )}
                                                                        {categoryId === 'recommended' && clip.music?.length > 0 && (
                                                                            <MusicCard title={clip.music[0].title} artist={clip.music[0].artist} variant="main" />
                                                                        )}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        ))}
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        ))}
                </div>
            </main>

            {/* Playlist Modal */}
            {showPlaylistModal && (
                <PlaylistModal
                    playlists={playlists}
                    onClose={() => {
                        setShowPlaylistModal(false);
                        setSelectedClip(null);
                    }}
                    onAdd={handlePlaylistAdd}
                />
            )}
        </div>
    );
}

export default CategoryPage; 