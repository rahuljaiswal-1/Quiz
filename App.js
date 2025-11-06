// App.js

import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
// import Question from "./Components/Question";
import Question from "./components/Question";
import qBank from "./components/QuestionBank";
import Score from "./components/Score";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AuthSystem from "./components/AuthSystem";
import Profile from "./components/Profile";
import CategorySelector from "./components/CategorySelector";
import HomePage from "./components/HomePage";
import AboutPage from "./components/AboutPage";
import "./App.css";
import "./responsive.css";

class App extends Component {
    constructor(props) {
        super(props);
        this.state = {
            questionBank: qBank,
            currentQuestions: [],
            currentQuestion: 0,
            selectedOption: "",
            score: 0,
            quizEnd: false,
            user: null,
            isAuthenticated: false,
            showProfile: false,
            showCategorySelector: false,
            currentPage: 'home',
        };
    }

    componentDidMount() {
        // Check if user is already logged in
        const token = localStorage.getItem('token');
        const user = localStorage.getItem('currentUser');

        if (token && user) {
            this.setState({
                user: JSON.parse(user),
                isAuthenticated: true
            });
        }
    }

    handleOptionChange = (e) => {
        this.setState({ selectedOption: e.target.value });
    };

    handleFormSubmit = (e) => {
        e.preventDefault();
        this.checkAnswer();
        this.handleNextQuestion();
    };

    checkAnswer = () => {
        const { currentQuestions, currentQuestion, selectedOption } = this.state;
        if (selectedOption === currentQuestions[currentQuestion].answer) {
            this.setState((prevState) => ({ score: prevState.score + 1 }));
        }
    };

    handleNextQuestion = () => {
        const { currentQuestions, currentQuestion } = this.state;
        if (currentQuestion + 1 < currentQuestions.length) {
            this.setState((prevState) => ({
                currentQuestion: prevState.currentQuestion + 1,
                selectedOption: "",
            }));
        } else {
            this.setState({
                quizEnd: true,
            });
            this.saveQuizScore();
        }
    };

    saveQuizScore = () => {
        const { user, score, currentQuestions } = this.state;
        const percentage = Math.round((score / currentQuestions.length) * 100);

        const quizResult = {
            score: score,
            total: currentQuestions.length,
            percentage: percentage,
            date: new Date().toLocaleDateString()
        };

        const updatedUser = {
            ...user,
            quizScores: [...(user.quizScores || []), quizResult]
        };

        // Update localStorage
        const users = JSON.parse(localStorage.getItem('quizUsers') || '[]');
        const updatedUsers = users.map(u => u.id === user.id ? updatedUser : u);
        localStorage.setItem('quizUsers', JSON.stringify(updatedUsers));
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));

        this.setState({ user: updatedUser });
    };

    handleAuthentication = (user) => {
        this.setState({
            user: user,
            isAuthenticated: true
        });
    };

    handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('currentUser');
        this.setState({
            user: null,
            isAuthenticated: false,
            currentQuestion: 0,
            selectedOption: "",
            score: 0,
            quizEnd: false,
            showProfile: false
        });
    };

    handleShowProfile = () => {
        this.setState({ showProfile: true });
    };

    handleCloseProfile = () => {
        this.setState({ showProfile: false });
    };

    handleUpdateUser = (updatedUser) => {
        this.setState({ user: updatedUser });
    };

    handleRestartQuiz = () => {
        this.setState({
            currentQuestion: 0,
            selectedOption: "",
            score: 0,
            quizEnd: false,
            showCategorySelector: true,
            currentQuestions: []
        });
    };

    handleStartQuiz = (selectedQuestions) => {
        this.setState({
            currentQuestions: selectedQuestions,
            currentQuestion: 0,
            selectedOption: "",
            score: 0,
            quizEnd: false,
            showCategorySelector: false,
            currentPage: 'quiz'
        });
    };

    handleNavigate = (page) => {
        this.setState({
            currentPage: page,
            showProfile: false,
            showCategorySelector: page === 'quiz'
        });
    };

    handleShowCategorySelector = () => {
        this.setState({
            showCategorySelector: true,
            currentPage: 'quiz'
        });
    };

    render() {
        const { questionBank, currentQuestions, currentQuestion, selectedOption, score, quizEnd, user, isAuthenticated, showProfile, showCategorySelector, currentPage } =
            this.state;

        if (!isAuthenticated) {
            return (
                <div className="App d-flex flex-column min-vh-100">
                    <Navbar
                        user={user}
                        onLogout={this.handleLogout}
                        onShowProfile={this.handleShowProfile}
                        onNavigate={this.handleNavigate}
                        currentPage={currentPage}
                    />
                    <AuthSystem onAuthenticated={this.handleAuthentication} />
                    <Footer user={user} />
                </div>
            );
        }

        if (showProfile) {
            return (
                <div className="App d-flex flex-column min-vh-100">
                    <Navbar
                        user={user}
                        onLogout={this.handleLogout}
                        onShowProfile={this.handleShowProfile}
                        onNavigate={this.handleNavigate}
                        currentPage={currentPage}
                    />
                    <Profile
                        user={user}
                        onUpdateUser={this.handleUpdateUser}
                        onClose={this.handleCloseProfile}
                    />
                    <Footer user={user} />
                </div>
            );
        }

        // Render different pages based on currentPage
        const renderPageContent = () => {
            switch (currentPage) {
                case 'home':
                    return <HomePage user={user} onStartQuiz={this.handleShowCategorySelector} />;

                case 'about':
                    return <AboutPage />;

                case 'quiz':
                    if (showCategorySelector) {
                        return (
                            <div className="d-flex flex-column align-items-center justify-content-center flex-grow-1 px-3">
                                <h1 className="app-title text-center mb-4">Welcome, {user.name}!</h1>
                                <CategorySelector
                                    onStartQuiz={this.handleStartQuiz}
                                    questionBank={questionBank}
                                />
                            </div>
                        );
                    } else if (currentQuestions.length > 0) {
                        return (
                            <div className="d-flex flex-column align-items-center justify-content-center flex-grow-1 px-3">
                                <div className="mb-3 text-center">
                                    <h2 className="text-primary">Quiz in Progress</h2>
                                    <div className="progress" style={{ height: '8px', maxWidth: '300px', margin: '0 auto' }}>
                                        <div
                                            className="progress-bar bg-success"
                                            style={{ width: `${((currentQuestion + 1) / currentQuestions.length) * 100}%` }}
                                        ></div>
                                    </div>
                                    <small className="text-muted">
                                        Question {currentQuestion + 1} of {currentQuestions.length}
                                    </small>
                                </div>

                                {!quizEnd ? (
                                    <Question
                                        question={currentQuestions[currentQuestion]}
                                        selectedOption={selectedOption}
                                        onOptionChange={this.handleOptionChange}
                                        onSubmit={this.handleFormSubmit}
                                    />
                                ) : (
                                    <Score
                                        score={score}
                                        totalQuestions={currentQuestions.length}
                                        onNextQuestion={this.handleRestartQuiz}
                                        className="score"
                                    />
                                )}
                            </div>
                        );
                    } else {
                        return <HomePage user={user} onStartQuiz={this.handleShowCategorySelector} />;
                    }

                default:
                    return <HomePage user={user} onStartQuiz={this.handleShowCategorySelector} />;
            }
        };

        return (
            <div className="App d-flex flex-column min-vh-100">
                <Navbar
                    user={user}
                    onLogout={this.handleLogout}
                    onShowProfile={this.handleShowProfile}
                    onNavigate={this.handleNavigate}
                    currentPage={currentPage}
                />
                {renderPageContent()}
                <Footer user={user} />
            </div>
        );
    }
}

export default App;