import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { getAllDateStrings } from '../utils/dateUtils';
import { motion, AnimatePresence } from "framer-motion";

const categories = [
    {
        id: 'recommended',
        title: '영화 음악',
        icon: '🎵',
        description: '영화 음악 클립 모음',
        color: 'from-purple-500 to-pink-500'
    },
    {
        id: 'movies',
        title: '영화',
        icon: '🎬',
        description: '영화 관련 클립 모음',
        color: 'from-blue-500 to-teal-500'
    },
    {
        id: 'opening',
        title: '오프닝',
        icon: '🎤',
        description: '프로그램 오프닝 모음',
        color: 'from-green-500 to-emerald-500'
    },
    {
        id: 'stories',
        title: '청취자 사연',
        icon: '📖',
        description: '감동적인 청취자 사연',
        color: 'from-yellow-500 to-orange-500'
    },
    {
        id: 'ads',
        title: '광고',
        icon: '📢',
        description: '추억의 광고 모음',
        color: 'from-red-500 to-pink-500'
    }
];

function MainPage() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [hoveredId, setHoveredId] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedYear, setSelectedYear] = useState("");
    const [selectedMonth, setSelectedMonth] = useState("");
    const [dateList, setDateList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedDate, setSelectedDate] = useState(null);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const navigate = useNavigate();

    // 실제 데이터 동적 로딩
    useEffect(() => {
        async function fetchAllBroadcasts() {
            setLoading(true);
            // 날짜 배열 동적 로드
            const dates = await getAllDateStrings();
            const results = [];
            for (let i = 0; i < dates.length; i++) {
                const date = dates[i];
                try {
                    const res = await fetch(`/data/${date}.json`);
                    if (!res.ok) continue;
                    const data = await res.json();
                    const theme = data[0]?.theme || data[0]?.title || "";
                    const summary = data[0]?.summary || data[0]?.text || "";
                    results.push({
                        id: i + 1,
                        date: formatDate(date),
                        theme,
                        summary,
                        rawDate: date
                    });
                } catch (e) {
                    // 무시
                }
            }
            setDateList(results);
            setLoading(false);
        }
        fetchAllBroadcasts();
    }, []);

    // 날짜 포맷 변환
    function formatDate(dateStr) {
        // 예: 19921104 -> 1992년 11월 4일(요일)
        const year = dateStr.slice(0, 4);
        const month = dateStr.slice(4, 6);
        const day = dateStr.slice(6, 8);
        // 요일 계산
        const week = ["일", "월", "화", "수", "목", "금", "토"];
        const d = new Date(`${year}-${month}-${day}`);
        return `${year}년 ${parseInt(month)}월 ${parseInt(day)}일(${week[d.getDay()]}요일)`;
    }

    // 연도/월 추출
    const years = useMemo(() => {
        const uniqueYears = new Set(dateList.map(item => item.date.split("년")[0]));
        return Array.from(uniqueYears).sort();
    }, [dateList]);
    const months = useMemo(() => {
        const uniqueMonths = new Set(dateList.map(item => {
            const month = item.date.split("년")[1].split("월")[0].trim();
            return month;
        }));
        return Array.from(uniqueMonths).sort((a, b) => parseInt(a) - parseInt(b));
    }, [dateList]);

    // 날짜 선택 필터링
    const filteredList = useMemo(() => {
        let list = dateList;
        if (selectedDate) {
            // 날짜가 선택된 경우 해당 날짜만 필터링
            const y = selectedDate.getFullYear();
            const m = selectedDate.getMonth() + 1;
            const d = selectedDate.getDate();
            const dateStr = `${y}년 ${m}월 ${d}일`;
            list = dateList.filter(item => item.date.startsWith(dateStr));
        } else {
            // 기존 연/월/검색 필터
            list = dateList.filter(item => {
                const matchesSearch = searchQuery === "" ||
                    (item.summary && item.summary.toLowerCase().includes(searchQuery.toLowerCase()));
                const matchesYear = selectedYear === "" ||
                    item.date.startsWith(selectedYear + "년");
                const matchesMonth = selectedMonth === "" ||
                    item.date.includes(selectedYear + "년 " + selectedMonth + "월");
                return matchesSearch && matchesYear && matchesMonth;
            });
        }
        return list;
    }, [searchQuery, selectedYear, selectedMonth, dateList, selectedDate]);

    // 연도별 그룹화
    const groupedByYear = useMemo(() => {
        const groups = {};
        filteredList.forEach(item => {
            const year = item.date.split('년')[0];
            if (!groups[year]) groups[year] = [];
            groups[year].push(item);
        });
        return groups;
    }, [filteredList]);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    const handleCategoryClick = (categoryId) => {
            navigate(`/category/${categoryId}`);
    };

    return (
        <div className="bg-gradient-to-b from-black via-gray-800 to-black text-white min-h-screen">
            <Navbar />
            <div>
                {/* 좌측 사이드바 - fixed로 변경 */}
                <motion.aside
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -100, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className={`${sidebarOpen ? 'w-64' : 'w-16'} fixed top-0 left-0 h-screen z-30 bg-gray-900/50 backdrop-blur-sm border-r border-gray-700 transition-all duration-300 ease-in-out`}
                >
                    <div className="sticky top-20 p-4">
                        <div className="flex items-center mb-6 px-2 justify-between">
                            {sidebarOpen && (
                                <h3 className="text-lg font-semibold text-white">카테고리</h3>
                            )}
                            <button
                                onClick={toggleSidebar}
                                className="text-xs text-gray-300 hover:text-yellow-400 px-2 py-1 rounded transition-colors duration-200"
                                title={sidebarOpen ? '사이드바 접기' : '사이드바 펼치기'}
                            >
                                {sidebarOpen ? '≪' : '≫'}
                            </button>
                        </div>
                        {sidebarOpen ? (
                            <nav className="space-y-2">
                                {categories.map((category) => (
                                    <motion.button
                                        key={category.id}
                                        whileHover={{ scale: 1.07, backgroundColor: '#3b3b3b' }}
                                        whileTap={{ scale: 0.97 }}
                                        onClick={() => handleCategoryClick(category.id)}
                                        className={`w-full flex items-center gap-2 text-left p-2 rounded-md mb-2 bg-gray-800 text-white text-sm font-medium border border-transparent hover:border-yellow-300 hover:bg-gray-700 transition-all duration-150`}
                                        style={{ boxShadow: 'none', backgroundImage: 'none' }}
                                    >
                                        <span className="text-xl">{category.icon}</span>
                                        <span>{category.title}</span>
                                    </motion.button>
                                ))}
                            </nav>
                        ) : (
                            <nav className="space-y-2">
                    {categories.map((category) => (
                                    <motion.button
                            key={category.id}
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleCategoryClick(category.id)}
                                        className="w-full p-3 rounded-lg transition-all duration-300 group bg-gray-800 hover:bg-gray-700 flex items-center justify-center"
                                        title={category.title}
                                    >
                                        <span className="text-2xl">{category.icon}</span>
                                    </motion.button>
                                ))}
                            </nav>
                        )}
                    </div>
                </motion.aside>
                {/* 메인 콘텐츠 - 좌측바 너비만큼 margin-left 적용 */}
                <main className={`flex-1 p-6 transition-all duration-300 ease-in-out ${sidebarOpen ? 'ml-64' : 'ml-16'}`}>
                    <div className="max-w-7xl mx-auto px-4 py-4">
                        {/* 프로그램 소개 섹션 */}
                        <div className="mb-8 p-6">
                            <div className="flex flex-col md:flex-row items-center gap-6">
                                <div className="flex-shrink-0">
                                    <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                                        <span className="text-3xl md:text-4xl">🎬</span>
                                    </div>
                                </div>
                                <div className="flex-1 text-center md:text-left">
                                    <h1 className="text-2xl md:text-3xl font-bold text-yellow-400 mb-2">
                                        정은임의 영화음악
                                    </h1>
                                    <p className="text-lg text-gray-300 mb-3">
                                        FM 라디오에서 만나는 영화와 음악의 아름다운 만남
                                    </p>
                                    <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                                        <span className="px-3 py-1 bg-blue-600/30 text-blue-300 rounded-full text-sm border border-blue-500/50">
                                            🎵 영화음악
                                        </span>
                                        <span className="px-3 py-1 bg-green-600/30 text-green-300 rounded-full text-sm border border-green-500/50">
                                            📻 라디오
                                        </span>
                                        <span className="px-3 py-1 bg-purple-600/30 text-purple-300 rounded-full text-sm border border-purple-500/50">
                                            🎬 영화
                                        </span>
                                        <span className="px-3 py-1 bg-orange-600/30 text-orange-300 rounded-full text-sm border border-orange-500/50">
                                            💝 추억
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        

                        {/* 검색/필터 */}
                        <div className="mb-8 space-y-4">
                            <div className="flex flex-col md:flex-row gap-4 items-center">
                                <input
                                    type="text"
                                    placeholder="요약 검색..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="flex-1 px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-yellow-400 focus:outline-none"
                                />
                                <div className="flex gap-2 items-center">
                                    <select
                                        value={selectedYear}
                                        onChange={(e) => setSelectedYear(e.target.value)}
                                        className="px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-yellow-400 focus:outline-none"
                                    >
                                        <option value="">전체 연도</option>
                                        {years.map(year => (
                                            <option key={year} value={year}>{year}년</option>
                                        ))}
                                    </select>
                                    <select
                                        value={selectedMonth}
                                        onChange={(e) => setSelectedMonth(e.target.value)}
                                        className="px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-yellow-400 focus:outline-none"
                                        disabled={!selectedYear}
                                    >
                                        <option value="">전체 월</option>
                                        {months.map(month => (
                                            <option key={month} value={month}>{month}월</option>
                                        ))}
                                    </select>
                                    {/* 날짜 선택 버튼 및 달력 */}
                                    <div className="relative">
                                        <button
                                            type="button"
                                            className="px-3 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 hover:border-yellow-400 focus:outline-none text-xs ml-1"
                                            onClick={() => setShowDatePicker(v => !v)}
                                        >
                                            {selectedDate ? `${selectedDate.getFullYear()}-${String(selectedDate.getMonth()+1).padStart(2,'0')}-${String(selectedDate.getDate()).padStart(2,'0')}` : '날짜 선택'}
                                        </button>
                                        {showDatePicker && (
                                            <div className="absolute z-50 mt-2 left-1/2 -translate-x-[84%]">
                                                <DatePicker
                                                    selected={selectedDate}
                                                    onChange={date => { setSelectedDate(date); setShowDatePicker(false); }}
                                                    inline
                                                    openToDate={selectedDate || new Date(1992, 10, 1)}
                                                    calendarClassName="bg-gray-900 text-white border border-gray-700 rounded-lg shadow-lg"
                                                    dayClassName={() => "hover:bg-yellow-400 hover:text-black"}
                                                />
                                                <button
                                                    className="block w-full text-xs text-gray-400 mt-1 hover:text-yellow-400"
                                                    onClick={() => { setSelectedDate(null); setShowDatePicker(false); }}
                                                >
                                                    선택 해제
                                                </button>
                                            </div>
                                        )}
                                </div>
                                </div>
                            </div>
                            {loading && (
                                <p className="text-gray-400 text-center">불러오는 중...</p>
                            )}
                            {!loading && filteredList.length === 0 && (
                                <p className="text-gray-400 text-center">
                                    검색 결과가 없습니다.
                                </p>
                            )}
                        </div>
                        {/* 다시듣기 카드 목록 */}
                        {Object.keys(groupedByYear).sort().map(year => (
                            <div key={year} className="mb-6">
                                <div className="text-lg font-bold text-yellow-300 mb-2 pl-1">{year}년</div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                                    <AnimatePresence>
                                    {groupedByYear[year].map((item) => (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 30 }}
                                            transition={{ duration: 0.25 }}
                                            onMouseEnter={() => setHoveredId(item.id)}
                                            onMouseLeave={() => setHoveredId(null)}
                                            onClick={() => navigate(`/replay/${item.id}`)}
                                            className={`bg-[#23272e] border border-gray-700 rounded-md transition-all duration-150 
                                                ${hoveredId === item.id ? 'ring-2 ring-yellow-300' : ''} cursor-pointer min-h-[100px] group`}
                                        >
                                            <div className="p-3">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-sm font-semibold text-white truncate">{item.date}</span>
                                                    <span className="text-gray-500 text-xs">#{item.id}</span>
                                                </div>
                                                <div>
                                                    <p className="text-gray-300 text-xs line-clamp-2 leading-snug">{item.summary}</p>
                                                </div>
                                            </div>
                                            <div className="border-t border-gray-700 px-3 py-2">
                                                <button
                                                    className="text-xs text-gray-400 hover:text-yellow-300 transition-colors duration-150 p-0 bg-transparent border-none outline-none hover:underline hover:decoration-yellow-300 hover:decoration-2"
                                                    style={{ boxShadow: 'none', border: 'none', background: 'none' }}
                                                >
                                                    자세히 보기 →
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                    </AnimatePresence>
                                </div>
                    </div>
                        ))}
                    </div>
                </main>
                </div>
        </div>
    );
}

export default MainPage;
