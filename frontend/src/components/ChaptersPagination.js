import API_HOST from '../config';
import React, { useState, useEffect, useCallback } from "react";
import ReactPaginate from "react-paginate";
import {
  FaBook,
  FaSearch,
  FaSort,
  FaRobot,
  FaChevronDown,
  FaChevronUp,
  FaTimes,
  FaBrain,
} from "react-icons/fa";
import axios from "axios";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const API_BASE = `${API_HOST}`;

// -------------------- Summary Box --------------------
const SummaryBox = ({ chapterId, summaries, onClose, theme }) => {
  const state = summaries[chapterId];
  if (!state) return null;

  const isDark = theme === "dark";
  const boxBg = isDark
    ? "bg-gray-700 border-gray-600"
    : "bg-blue-50 border-blue-200";
  const textColor = isDark ? "text-gray-200" : "text-gray-700";
  const labelColor = isDark ? "text-blue-300" : "text-blue-600";
  const closeBtnColor = isDark
    ? "text-gray-400 hover:text-white"
    : "text-gray-400 hover:text-gray-700";

  return (
    <tr>
      <td colSpan={4} className="px-2 pb-3">
        <div className={`rounded-lg border p-4 text-[13px] ${boxBg} relative`}>
          <div className={`flex items-center gap-2 mb-2 font-semibold ${labelColor}`}>
            <FaRobot className="text-sm" />
            <span>AI Chapter Summary</span>
            <button
              onClick={() => onClose(chapterId)}
              className={`ml-auto transition-colors ${closeBtnColor}`}
              title="Close"
            >
              <FaTimes />
            </button>
          </div>

          {state.loading && (
            <div className="flex items-center gap-2 text-gray-400">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8z"
                />
              </svg>
              <span>Generating summary...</span>
            </div>
          )}

          {state.error && !state.loading && (
            <p className="text-red-400">{state.error}</p>
          )}

          {state.text && !state.loading && (
            <p className={`leading-relaxed ${textColor}`}>{state.text}</p>
          )}
        </div>
      </td>
    </tr>
  );
};

// -------------------- Score Badge --------------------
const ScoreBadge = ({ label, value, theme }) => {
  const isDark = theme === "dark";

  return (
    <div
      className={`rounded-md px-3 py-2 border text-sm ${
        isDark
          ? "bg-gray-800 border-gray-600 text-gray-100"
          : "bg-white border-gray-200 text-gray-800"
      }`}
    >
      <span className="font-semibold">{label}:</span> {value ?? 0}/10
    </div>
  );
};

// -------------------- Feedback Box --------------------
const FeedbackBox = ({ chapterId, feedbackState, onClose, theme }) => {
  const state = feedbackState[chapterId];
  if (!state) return null;

  const isDark = theme === "dark";
  const boxBg = isDark
    ? "bg-gray-700 border-gray-600"
    : "bg-purple-50 border-purple-200";
  const textColor = isDark ? "text-gray-200" : "text-gray-700";
  const subLabelColor = isDark ? "text-purple-300" : "text-purple-700";
  const sectionTitleColor = isDark ? "text-white" : "text-gray-900";
  const closeBtnColor = isDark
    ? "text-gray-400 hover:text-white"
    : "text-gray-400 hover:text-gray-700";

  const feedback = state.data;

  return (
    <tr>
      <td colSpan={4} className="px-2 pb-3">
        <div className={`rounded-lg border p-4 text-[13px] ${boxBg} relative`}>
          <div className={`flex items-center gap-2 mb-3 font-semibold ${subLabelColor}`}>
            <FaBrain className="text-sm" />
            <span>AI Chapter Feedback</span>
            <button
              onClick={() => onClose(chapterId)}
              className={`ml-auto transition-colors ${closeBtnColor}`}
              title="Close"
            >
              <FaTimes />
            </button>
          </div>

          {state.loading && (
            <div className="flex items-center gap-2 text-gray-400">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8z"
                />
              </svg>
              <span>Analyzing chapter...</span>
            </div>
          )}

          {state.error && !state.loading && (
            <p className="text-red-400">{state.error}</p>
          )}

          {feedback && !state.loading && (
            <div className={`space-y-4 ${textColor}`}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <ScoreBadge
                  label="Pacing"
                  value={feedback?.score?.pacing}
                  theme={theme}
                />
                <ScoreBadge
                  label="Readability"
                  value={feedback?.score?.readability}
                  theme={theme}
                />
                <ScoreBadge
                  label="Engagement"
                  value={feedback?.score?.engagement}
                  theme={theme}
                />
              </div>

              <div>
                <h4 className={`font-semibold mb-1 ${sectionTitleColor}`}>Pacing</h4>
                <p className="leading-relaxed">{feedback.pacing}</p>
              </div>

              <div>
                <h4 className={`font-semibold mb-1 ${sectionTitleColor}`}>Readability</h4>
                <p className="leading-relaxed">{feedback.readability}</p>
              </div>

              <div>
                <h4 className={`font-semibold mb-1 ${sectionTitleColor}`}>Engagement</h4>
                <p className="leading-relaxed">{feedback.engagement}</p>
              </div>

              <div>
                <h4 className={`font-semibold mb-2 ${sectionTitleColor}`}>Suggestions</h4>
                {Array.isArray(feedback.suggestions) && feedback.suggestions.length > 0 ? (
                  <ul className="list-disc pl-5 space-y-1">
                    {feedback.suggestions.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No suggestions available.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </td>
    </tr>
  );
};

// -------------------- Main Component --------------------
const ChaptersPagination = ({ bookId, bookTitle }) => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortOrder, setSortOrder] = useState("asc");

  const [summaries, setSummaries] = useState({});
  const [feedbacks, setFeedbacks] = useState({});
  const [loading, setLoading] = useState({});
  const [feedbackErrors, setFeedbackErrors] = useState({});

  const theme = useSelector((state) => state.userData.theme);
  const isDark = theme === "dark";

  useEffect(() => {
    const fetchChapters = async () => {
      try {
        const response = await axios.get(`${API_BASE}/api/books/${bookId}`);

        const chaptersWithDates = (response.data.chapters || []).map((ch) => ({
          ...ch,
          createdAt: new Date(ch.createdAt?.$date || ch.createdAt),
        }));

        setData(chaptersWithDates);
        setFilteredData(chaptersWithDates);

       // const initialFeedbackState = {};
        //chaptersWithDates.forEach((chapter) => {
          //if (chapter.feedback) {
            //initialFeedbackState[chapter._id] = {
              //data: chapter.feedback,
              //open: false,
              //loading: false,
              //error: null,
            //};
          //}
        //});

        //if (Object.keys(initialFeedbackState).length > 0) {
          //setFeedbacks(initialFeedbackState);
        //}
      } catch (err) {
        console.error("Error fetching chapters:", err);
      }
    };

    fetchChapters();
  }, [bookId]);

  // -------------------- Summary Handlers --------------------
  const handleSummarize = useCallback(
    async (chapterId) => {
      if (summaries[chapterId]?.open && summaries[chapterId]?.text) {
        setSummaries((prev) => ({
          ...prev,
          [chapterId]: { ...prev[chapterId], open: false },
        }));
        return;
      }

      if (summaries[chapterId]?.text) {
        setSummaries((prev) => ({
          ...prev,
          [chapterId]: { ...prev[chapterId], open: true },
        }));
        return;
      }

      setSummaries((prev) => ({
        ...prev,
        [chapterId]: {
          loading: true,
          text: null,
          error: null,
          open: true,
        },
      }));

      try {
        const res = await axios.post(`${API_BASE}/api/chapters/${chapterId}/summarize`);

        setSummaries((prev) => ({
          ...prev,
          [chapterId]: {
            loading: false,
            text: res.data.summary,
            error: null,
            open: true,
          },
        }));
      } catch (err) {
        const msg =
          err?.response?.data?.message ||
          err?.response?.data?.error ||
          "Failed to generate summary. Please try again.";

        setSummaries((prev) => ({
          ...prev,
          [chapterId]: {
            loading: false,
            text: null,
            error: msg,
            open: true,
          },
        }));
      }
    },
    [summaries]
  );

  const handleCloseSummary = useCallback((chapterId) => {
    setSummaries((prev) => ({
      ...prev,
      [chapterId]: { ...prev[chapterId], open: false },
    }));
  }, []);

  // -------------------- Feedback Handlers --------------------
  const handleAnalyze = useCallback(
    async (chapterId) => {
      if (loading[chapterId]) return;

      if (feedbacks[chapterId]?.open && feedbacks[chapterId]?.data) {
        setFeedbacks((prev) => ({
          ...prev,
          [chapterId]: { ...prev[chapterId], open: false },
        }));
        return;
      }

      if (feedbacks[chapterId]?.data) {
        setFeedbacks((prev) => ({
          ...prev,
          [chapterId]: { ...prev[chapterId], open: true },
        }));
        return;
      }

      setLoading((prev) => ({ ...prev, [chapterId]: true }));
      setFeedbackErrors((prev) => ({ ...prev, [chapterId]: null }));
      setFeedbacks((prev) => ({
        ...prev,
        [chapterId]: {
          data: null,
          open: true,
          loading: true,
          error: null,
        },
      }));

      try {
        const res = await axios.post(`${API_BASE}/api/chapters/${chapterId}/feedback`);
        const feedbackObject = res?.data?.feedback;

        setFeedbacks((prev) => ({
          ...prev,
          [chapterId]: {
            data: feedbackObject,
            open: true,
            loading: false,
            error: null,
          },
        }));
      } catch (err) {
        const msg =
          err?.response?.data?.message ||
          err?.response?.data?.error ||
          "Failed to analyze chapter. Please try again.";

        setFeedbackErrors((prev) => ({ ...prev, [chapterId]: msg }));
        setFeedbacks((prev) => ({
          ...prev,
          [chapterId]: {
            data: null,
            open: true,
            loading: false,
            error: msg,
          },
        }));
      } finally {
        setLoading((prev) => ({ ...prev, [chapterId]: false }));
      }
    },
    [feedbacks, loading]
  );

  const handleCloseFeedback = useCallback((chapterId) => {
    setFeedbacks((prev) => ({
      ...prev,
      [chapterId]: { ...prev[chapterId], open: false },
    }));
  }, []);

  // -------------------- Table Helpers --------------------
  const handlePageClick = (e) => setCurrentPage(e.selected);

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(0);
  };

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    const filtered = data.filter((chapter) =>
      chapter.title.toLowerCase().includes(term.toLowerCase())
    );

    setFilteredData(filtered);
    setCurrentPage(0);
  };

  const handleSort = () => {
    const sorted = [...filteredData].sort((a, b) =>
      sortOrder === "asc" ? a.createdAt - b.createdAt : b.createdAt - a.createdAt
    );

    setFilteredData(sorted);
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  const pageCount = Math.ceil(filteredData.length / itemsPerPage);
  const offset = currentPage * itemsPerPage;
  const currentPageData = filteredData.slice(offset, offset + itemsPerPage);

  // -------------------- Styling --------------------
  const containerStyles = isDark ? "bg-gray-800 text-white" : "bg-white text-black";
  const inputStyles = isDark
    ? "bg-gray-700 border-gray-500 text-white"
    : "bg-white border-gray-300 text-black";
  const tableStyles = isDark ? "bg-gray-900 text-white" : "bg-white text-black";
  const headerStyles = isDark ? "text-[#c2a970]" : "text-black";
  const dateBgColor = isDark ? "bg-gray-800" : "bg-[#eff3f8]";
  const borderStyles = isDark ? "border-gray-600" : "border-gray-300";
  const rowHover = isDark ? "hover:bg-gray-700" : "hover:bg-gray-100";

  const getSummarizeBtn = (chapterId) => {
    const s = summaries[chapterId];
    if (s?.loading) {
      return "flex items-center gap-1 text-[11px] px-2 py-1 rounded bg-gray-500 text-white cursor-not-allowed";
    }
    if (s?.text && s?.open) {
      return "flex items-center gap-1 text-[11px] px-2 py-1 rounded bg-blue-700 text-white hover:bg-blue-800 transition-colors cursor-pointer";
    }
    return "flex items-center gap-1 text-[11px] px-2 py-1 rounded bg-[#337ab7] text-white hover:bg-blue-700 transition-colors cursor-pointer";
  };

  const getSummarizeLabel = (chapterId) => {
    const s = summaries[chapterId];

    if (s?.loading) {
      return (
        <>
          <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24" fill="none">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          Generating...
        </>
      );
    }

    if (s?.text && s?.open) {
      return (
        <>
          <FaChevronUp className="text-[10px]" />
          Hide
        </>
      );
    }

    if (s?.text) {
      return (
        <>
          <FaChevronDown className="text-[10px]" />
          Summary
        </>
      );
    }

    return (
      <>
        <FaRobot className="text-[10px]" />
        Summarize
      </>
    );
  };

  const getAnalyzeBtn = (chapterId) => {
    if (loading[chapterId]) {
      return "flex items-center gap-1 text-[11px] px-2 py-1 rounded bg-gray-500 text-white cursor-not-allowed";
    }

    if (feedbacks[chapterId]?.data && feedbacks[chapterId]?.open) {
      return "flex items-center gap-1 text-[11px] px-2 py-1 rounded bg-purple-700 text-white hover:bg-purple-800 transition-colors cursor-pointer";
    }

    return "flex items-center gap-1 text-[11px] px-2 py-1 rounded bg-[#7c3aed] text-white hover:bg-purple-700 transition-colors cursor-pointer";
  };

  const getAnalyzeLabel = (chapterId) => {
    if (loading[chapterId]) {
      return (
        <>
          <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24" fill="none">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          Analyzing...
        </>
      );
    }

    if (feedbacks[chapterId]?.data && feedbacks[chapterId]?.open) {
      return (
        <>
          <FaChevronUp className="text-[10px]" />
          Hide
        </>
      );
    }

    if (feedbacks[chapterId]?.data) {
      return (
        <>
          <FaChevronDown className="text-[10px]" />
          Feedback
        </>
      );
    }

    return (
      <>
        <FaBrain className="text-[10px]" />
        Analyze
      </>
    );
  };

  return (
    <div className={`p-6 mb-6 ${containerStyles}`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className={`text-[16px] font-bold flex items-center ${headerStyles}`}>
          <FaBook className="mr-2" /> TABLE OF CONTENTS
        </h2>
        <div className="text-white bg-gray-400 p-1 text-sm">{data.length} Chapters</div>
      </div>

      <div className="flex flex-col sm:flex-row sm:justify-between gap-4 items-center mb-4">
        <select
          className={`border rounded-md p-2 ${inputStyles}`}
          value={itemsPerPage}
          onChange={handleItemsPerPageChange}
        >
          <option value="10">10 entries per page</option>
          <option value="25">25 entries per page</option>
          <option value="50">50 entries per page</option>
        </select>

        <div className="relative">
          <input
            type="text"
            className={`border rounded-md p-2 pl-10 ${inputStyles}`}
            placeholder="Search..."
            value={searchTerm}
            onChange={handleSearch}
          />
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
        </div>
      </div>

      <div className="overflow-x-auto text-[14px]">
        <table className={`min-w-full border-collapse ${tableStyles}`}>
          <thead>
            <tr>
              <th className={`p-2 text-left ${borderStyles}`}>Chapter Name</th>
              <th className={`p-2 text-center ${borderStyles}`}>AI Summary</th>
              <th className={`p-2 text-center ${borderStyles}`}>AI Feedback</th>
              <th
                className={`p-2 text-right cursor-pointer ${borderStyles}`}
                onClick={handleSort}
              >
                Release Date <FaSort className="inline" />
              </th>
            </tr>
          </thead>

          <tbody>
            {currentPageData.map((chapter, index) => (
              <React.Fragment key={chapter._id || index}>
                <tr className={`border-b ${borderStyles} ${rowHover}`}>
                  <td className={`p-2 text-[#337ab7] hover:underline ${borderStyles}`}>
                    <Link to={`/fiction/${bookId}/${bookTitle}/chapter/${chapter._id}/${chapter.title}`}>
                      {chapter.title}
                    </Link>
                  </td>

                  <td className={`p-2 text-center ${borderStyles}`}>
                    <button
                      className={getSummarizeBtn(chapter._id)}
                      onClick={() => handleSummarize(chapter._id)}
                      disabled={summaries[chapter._id]?.loading}
                    >
                      {getSummarizeLabel(chapter._id)}
                    </button>
                  </td>

                  <td className={`p-2 text-center ${borderStyles}`}>
                    <button
                      className={getAnalyzeBtn(chapter._id)}
                      onClick={() => handleAnalyze(chapter._id)}
                      disabled={loading[chapter._id]}
                    >
                      {getAnalyzeLabel(chapter._id)}
                    </button>

                    {feedbackErrors[chapter._id] && !feedbacks[chapter._id]?.open && (
                      <p className="text-red-500 text-xs mt-2">{feedbackErrors[chapter._id]}</p>
                    )}
                  </td>

                  <td className={`p-2 text-right text-[#337ab7] ${dateBgColor} ${borderStyles}`}>
                    {chapter.createdAt?.toLocaleDateString()}
                  </td>
                </tr>

                {summaries[chapter._id]?.open && (
                  <SummaryBox
                    chapterId={chapter._id}
                    summaries={summaries}
                    onClose={handleCloseSummary}
                    theme={theme}
                  />
                )}

                {feedbacks[chapter._id]?.open && (
                  <FeedbackBox
                    chapterId={chapter._id}
                    feedbackState={feedbacks}
                    onClose={handleCloseFeedback}
                    theme={theme}
                  />
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex justify-center">
        <ReactPaginate
          previousLabel={"← Previous"}
          nextLabel={"Next →"}
          breakLabel={"..."}
          pageCount={pageCount}
          marginPagesDisplayed={1}
          pageRangeDisplayed={3}
          onPageChange={handlePageClick}
          containerClassName={"inline-flex list-none pagination"}
          pageClassName={"inline mx-1"}
          pageLinkClassName={"px-3 py-1 rounded hover:bg-[#337ab7] hover:text-white text-white"}
          previousClassName={"inline mx-1"}
          previousLinkClassName={"px-3 py-1 rounded hover:bg-[#337ab7] hover:text-white"}
          nextClassName={"inline mx-1"}
          nextLinkClassName={"px-3 py-1 rounded hover:bg-[#337ab7] hover:text-white"}
          activeClassName={"rounded mt-[-3px] py-[3px] bg-[#337ab7] text-white"}
          forcePage={currentPage}
        />
      </div>
    </div>
  );
};

export default ChaptersPagination;