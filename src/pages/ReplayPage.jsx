import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getAllDateStrings } from '../utils/dateUtils';

function ReplayPage() {
    const [dateList, setDateList] = useState([]);
    useEffect(() => {
        async function fetchDates() {
            const dates = await getAllDateStrings();
            setDateList(dates.map(date => ({ date })));
        }
        fetchDates();
    }, []);

    const [hoveredId, setHoveredId] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedYear, setSelectedYear] = useState("");
    const [selectedMonth, setSelectedMonth] = useState("");

    // Extract unique years and months from dateList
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

    // Filter dateList based on search query and selected year/month
    const filteredList = useMemo(() => {
        return dateList.filter(item => {
            const matchesSearch = searchQuery === "" ||
                item.theme.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.summary.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesYear = selectedYear === "" ||
                item.date.startsWith(selectedYear + "년");

            const matchesMonth = selectedMonth === "" ||
                item.date.includes(selectedYear + "년 " + selectedMonth + "월");

            return matchesSearch && matchesYear && matchesMonth;
        });
    }, [searchQuery, selectedYear, selectedMonth, dateList]);

    return (
        <div className="bg-gradient-to-b from-black via-gray-900 to-black text-white min-h-screen">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 text-transparent bg-clip-text">
                        📻 다시 듣기
                    </h1>
                    <p className="text-gray-400 text-lg">
                        FM 영화음악 방송을 다시 들어보세요
                    </p>
                </div>

                {/* Search and Filter Section */}
                <div className="mb-8 space-y-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        <input
                            type="text"
                            placeholder="테마나 요약 검색..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="flex-1 px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-yellow-400 focus:outline-none"
                        />
                        <div className="flex gap-4">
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
                        </div>
                    </div>
                    {filteredList.length === 0 && (
                        <p className="text-gray-400 text-center">
                            검색 결과가 없습니다.
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredList.map((item) => (
                        <Link
                            key={item.id}
                            to={`/replay/${item.id}`}
                            className="block"
                            onMouseEnter={() => setHoveredId(item.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            <div className={`bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-all duration-300 
                                ${hoveredId === item.id ? 'transform scale-105 shadow-2xl ring-2 ring-yellow-400' : 'hover:shadow-xl'}`}>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h2 className="text-xl font-semibold text-yellow-400">
                                            {item.date}
                                        </h2>
                                        <span className="text-gray-400 text-sm">
                                            #{item.id}
                                        </span>
                                    </div>

                                    <div className="mb-4">
                                        <h3 className="text-lg font-medium text-blue-400 mb-2">
                                            🎬 테마
                                        </h3>
                                        <p className="text-gray-300">
                                            {item.theme}
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-medium text-blue-400 mb-2">
                                            📝 요약
                                        </h3>
                                        <p className="text-gray-300 line-clamp-3">
                                            {item.summary}
                                        </p>
                                    </div>
                                </div>

                                <div className={`bg-gray-700 px-6 py-4 transition-all duration-300
                                    ${hoveredId === item.id ? 'bg-yellow-500/10' : ''}`}>
                                    <button className="text-yellow-400 font-medium hover:text-yellow-300 transition-colors duration-300">
                                        자세히 보기 →
                                    </button>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ReplayPage;
