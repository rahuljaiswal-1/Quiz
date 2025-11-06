// Score.js

import React, { Component } from 'react';
import '../App.css'

class Score extends Component {
    render() {
        const { score, totalQuestions = 5, onNextQuestion } = this.props;
        const percentage = Math.round((score / totalQuestions) * 100);

        const getScoreMessage = () => {
            if (percentage >= 80) return "🎉 Excellent work!";
            if (percentage >= 60) return "👍 Good job!";
            if (percentage >= 40) return "👌 Not bad!";
            return "💪 Keep practicing!";
        };

        const getScoreColor = () => {
            if (percentage >= 80) return "text-success";
            if (percentage >= 60) return "text-primary";
            if (percentage >= 40) return "text-warning";
            return "text-danger";
        };

        return (
            <div className="score-card card shadow-lg w-100" style={{ maxWidth: '500px' }}>
                <div className="card-body text-center p-4 p-md-5">
                    <h2 className="card-title mb-4">🏆 Quiz Results</h2>

                    <div className="mb-4">
                        <div className={`display-4 fw-bold ${getScoreColor()}`}>
                            {score}/{totalQuestions}
                        </div>
                        <div className={`h3 ${getScoreColor()}`}>
                            {percentage}%
                        </div>
                    </div>

                    <div className="mb-4">
                        <h4 className="text-muted text-responsive">{getScoreMessage()}</h4>
                    </div>

                    <div className="progress mb-4" style={{ height: '20px' }}>
                        <div
                            className={`progress-bar ${percentage >= 80 ? 'bg-success' : percentage >= 60 ? 'bg-primary' : percentage >= 40 ? 'bg-warning' : 'bg-danger'}`}
                            role="progressbar"
                            style={{ width: `${percentage}%` }}
                        >
                            <span className="d-none d-sm-inline">{percentage}%</span>
                        </div>
                    </div>

                    <div className="row mb-4">
                        <div className="col-4">
                            <div className="text-center">
                                <div className="h5 text-primary">{score}</div>
                                <small className="text-muted">Correct</small>
                            </div>
                        </div>
                        <div className="col-4">
                            <div className="text-center">
                                <div className="h5 text-danger">{totalQuestions - score}</div>
                                <small className="text-muted">Wrong</small>
                            </div>
                        </div>
                        <div className="col-4">
                            <div className="text-center">
                                <div className="h5 text-info">{totalQuestions}</div>
                                <small className="text-muted">Total</small>
                            </div>
                        </div>
                    </div>

                    <div className="d-grid gap-2">
                        <button
                            className="btn btn-primary btn-lg"
                            onClick={onNextQuestion}
                        >
                            🔄 Take Quiz Again
                        </button>
                    </div>

                    <div className="mt-3">
                        <small className="text-muted text-responsive">
                            Your score has been saved to your profile!
                        </small>
                    </div>
                </div>
            </div>
        );
    }
}

export default Score;