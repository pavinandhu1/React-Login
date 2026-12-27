
import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();

    return (
        <div className="nova-dashboard">

            {/* Header */}
            <header className="nova-header">
                <h2>✦ NovaSpace</h2>

                <div className="profile">
                    <span>P</span>
                    <p>My Profile</p>
                </div>
            </header>


            {/* Main Content */}
            <main className="dashboard-content">

                {/* Welcome Section */}
                <section className="welcome-banner">

                    <div className="welcome-text">
                        <h1>
                            Welcome to <span>NovaSpace!</span>
                        </h1>

                        <p>
                            Your space to explore, learn and grow.
                            Dream bigger, achieve more!
                        </p>
                    </div>

                    <div className="space-art">
                        <div className="planet">🪐</div>
                        <div className="laptop">💻</div>
                        <div className="star">✦</div>
                    </div>

                </section>


                {/* Overview */}
                <h2 className="section-title">Overview</h2>

                <section className="overview-cards">

                    <div className="overview-card purple-card">
                        <div className="card-icon">📁</div>
                        <h3>My Projects</h3>
                        <h1>04</h1>
                        <p>Your projects</p>
                    </div>

                    <div className="overview-card green-card">
                        <div className="card-icon">✓</div>
                        <h3>Completed</h3>
                        <h1>08</h1>
                        <p>Tasks done</p>
                    </div>

                    <div className="overview-card orange-card">
                        <div className="card-icon">◷</div>
                        <h3>Pending</h3>
                        <h1>03</h1>
                        <p>Pending tasks</p>
                    </div>

                    <div className="overview-card blue-card">
                        <div className="card-icon">♧</div>
                        <h3>Notifications</h3>
                        <h1>02</h1>
                        <p>New alerts</p>
                    </div>

                </section>


                {/* About NovaSpace */}
                <section className="about-banner">

                    <div className="about-text">
                        <h2>About NovaSpace</h2>

                        <p>
                            NovaSpace is your personal digital
                            workspace. Organize your goals,
                            explore new ideas and stay inspired
                            every day.
                        </p>

                        <button className="explore-button">
                            ✦ Explore More
                        </button>
                    </div>

                    <div className="rocket-art">
                        🚀
                    </div>

                </section>


                {/* Logout */}
                <div className="logout-section">
                    <button
                        className="logout-button"
                        onClick={() => navigate("/")}
                    >
                        ⇥ Logout
                    </button>
                </div>

            </main>

        </div>
    );
}

export default Dashboard;
