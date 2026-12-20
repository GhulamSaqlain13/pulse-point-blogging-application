import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  ArcElement,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import axios from "axios";

ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  ArcElement,
  Legend
);

const Chart = () => {
  const [myBlogs, setMyBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:4000/api/v1/blog/myblogs",
          { withCredentials: true }
        );
        setMyBlogs(data.blogs || []);
      } catch (error) {
        console.error("Failed to fetch blogs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMyBlogs();
  }, []);

  const publishedBlogs = myBlogs.filter((blog) => blog.published !== false);
  const draftBlogs = myBlogs.filter((blog) => blog.published === false);

  // Count by category
  const categoryCount = myBlogs.reduce((acc, blog) => {
    acc[blog.category] = (acc[blog.category] || 0) + 1;
    return acc;
  }, {});

  const publishData = {
    labels: ["Published", "Drafts"],
    datasets: [
      {
        data: [publishedBlogs.length, draftBlogs.length],
        backgroundColor: ["var(--accent)", "var(--ink-3)"],
        borderWidth: 0,
      },
    ],
  };

  const categoryData = {
    labels: Object.keys(categoryCount),
    datasets: [
      {
        data: Object.values(categoryCount),
        backgroundColor: [
          "#e2552d",
          "#0ea5e9",
          "#22c55e",
          "#f59e0b",
          "#8b5cf6",
          "#ec4899",
        ],
        borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
    },
  };

  // Simulated monthly data
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const monthlyViews = [120, 190, 300, 500, 400, 650];

  return (
    <>
      <div className="dash-top">
        <h1>Analytics</h1>
      </div>

      {/* KPIs */}
      <div className="kpis">
        <div className="kpi">
          <span>Total Posts</span>
          <b>{myBlogs.length}</b>
        </div>
        <div className="kpi">
          <span>Published</span>
          <b>{publishedBlogs.length}</b>
          <small>
            {myBlogs.length > 0
              ? Math.round((publishedBlogs.length / myBlogs.length) * 100)
              : 0}
            %
          </small>
        </div>
        <div className="kpi">
          <span>Total Views</span>
          <b>2.4k</b>
          <small>+18%</small>
        </div>
        <div className="kpi">
          <span>Avg. Read Time</span>
          <b>4.2m</b>
        </div>
      </div>

      {loading ? (
        <div className="panel">
          <p style={{ color: "var(--ink-3)" }}>Loading analytics...</p>
        </div>
      ) : (
        <>
          {/* Charts */}
          <div className="chart-wrap">
            <div className="panel">
              <h2>Publication Status</h2>
              <div style={{ height: "280px", marginTop: "20px" }}>
                <Doughnut data={publishData} options={chartOptions} />
              </div>
            </div>

            <div className="panel">
              <h2>Posts by Category</h2>
              <div style={{ height: "280px", marginTop: "20px" }}>
                {Object.keys(categoryCount).length > 0 ? (
                  <Doughnut data={categoryData} options={chartOptions} />
                ) : (
                  <p style={{ color: "var(--ink-3)", textAlign: "center" }}>
                    No category data available
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="panel" style={{ marginTop: "24px" }}>
            <h2>Monthly Views</h2>
            <div className="bars" style={{ marginTop: "20px" }}>
              {monthlyViews.map((views, i) => (
                <div
                  key={i}
                  style={{ height: `${(views / Math.max(...monthlyViews)) * 100}%` }}
                  title={`${views} views`}
                />
              ))}
            </div>
            <div className="bars-labels">
              {months.map((month) => (
                <span key={month}>{month}</span>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="panel" style={{ marginTop: "24px" }}>
            <h2>Performance Summary</h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "20px",
                marginTop: "16px",
              }}
            >
              <div>
                <p style={{ color: "var(--ink-3)", fontSize: "0.85rem" }}>
                  Most Popular Category
                </p>
                <strong>
                  {Object.entries(categoryCount).sort((a, b) => b[1] - a[1])[0]?.[0] ||
                    "N/A"}
                </strong>
              </div>
              <div>
                <p style={{ color: "var(--ink-3)", fontSize: "0.85rem" }}>
                  Best Performing Month
                </p>
                <strong>June</strong>
              </div>
              <div>
                <p style={{ color: "var(--ink-3)", fontSize: "0.85rem" }}>
                  Engagement Rate
                </p>
                <strong>12.4%</strong>
              </div>
              <div>
                <p style={{ color: "var(--ink-3)", fontSize: "0.85rem" }}>
                  Growth (This Month)
                </p>
                <strong style={{ color: "#22c55e" }}>+24%</strong>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Chart;
