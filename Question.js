// Question.js

import React, { Component } from "react";
import Options from "./Option";

class Question extends Component {
    render() {
        const { question, selectedOption, onOptionChange, onSubmit } = this.props;

        return (
            <div className="question-card card shadow-lg w-100" style={{ maxWidth: '600px' }}>
                <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="badge bg-primary fs-6">Question {question.id}</span>
                        <span className="text-muted small">📝 Quiz</span>
                    </div>

                    <h4 className="question-text mb-4 text-responsive">{question.question}</h4>

                    <form onSubmit={onSubmit}>
                        <Options
                            options={question.options}
                            selectedOption={selectedOption}
                            onOptionChange={onOptionChange}
                        />
                        <div className="d-grid gap-2 mt-4">
                            <button
                                type="submit"
                                className="btn btn-primary btn-lg"
                                disabled={!selectedOption}
                            >
                                {selectedOption ? '✓ Submit Answer' : 'Select an Answer'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        )
    }
}

export default Question;