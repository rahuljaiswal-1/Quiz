import React, { useState } from 'react';

const CategorySelector = ({ onStartQuiz, questionBank }) => {
     const [selectedCategory, setSelectedCategory] = useState('All');
     const [numberOfQuestions, setNumberOfQuestions] = useState(10);

     const categories = ['All', 'English', 'Reasoning', 'Mathematics', 'Quantitative', 'General Awareness'];

     const getQuestionsByCategory = () => {
          if (selectedCategory === 'All') {
               return questionBank;
          }
          return questionBank.filter(q => q.category === selectedCategory);
     };

     const handleStartQuiz = () => {
          const availableQuestions = getQuestionsByCategory();
          const shuffled = [...availableQuestions].sort(() => 0.5 - Math.random());
          const selectedQuestions = shuffled.slice(0, Math.min(numberOfQuestions, availableQuestions.length));
          onStartQuiz(selectedQuestions);
     };

     const availableQuestions = getQuestionsByCategory();

     return (
          <div className="container mt-4">
               <div className="row justify-content-center">
                    <div className="col-12 col-md-8 col-lg-6">
                         <div className="card shadow-lg">
                              <div className="card-header bg-primary text-white text-center">
                                   <h3 className="mb-0">🎯 Quiz Configuration</h3>
                              </div>
                              <div className="card-body p-4">
                                   <div className="mb-4">
                                        <label className="form-label fw-bold">📚 Select Category:</label>
                                        <select
                                             className="form-select form-select-lg"
                                             value={selectedCategory}
                                             onChange={(e) => setSelectedCategory(e.target.value)}
                                        >
                                             {categories.map(category => (
                                                  <option key={category} value={category}>
                                                       {category === 'All' ? '🌟 All Categories' : `📖 ${category}`}
                                                  </option>
                                             ))}
                                        </select>
                                        <div className="form-text">
                                             Available questions: <strong>{availableQuestions.length}</strong>
                                        </div>
                                   </div>

                                   <div className="mb-4">
                                        <label className="form-label fw-bold">🔢 Number of Questions:</label>
                                        <select
                                             className="form-select form-select-lg"
                                             value={numberOfQuestions}
                                             onChange={(e) => setNumberOfQuestions(parseInt(e.target.value))}
                                        >
                                             <option value={5}>5 Questions</option>
                                             <option value={10}>10 Questions</option>
                                             <option value={15}>15 Questions</option>
                                             <option value={20}>20 Questions</option>
                                             <option value={25}>25 Questions</option>
                                             <option value={50}>50 Questions</option>
                                             <option value={100}>All 100 Questions</option>
                                        </select>
                                   </div>

                                   <div className="mb-4 p-3 bg-light rounded">
                                        <h6 className="fw-bold mb-2">📊 Category Breakdown:</h6>
                                        <div className="row text-center">
                                             <div className="col-6 col-md-4 mb-2">
                                                  <small className="text-muted">English</small>
                                                  <div className="fw-bold text-primary">20</div>
                                             </div>
                                             <div className="col-6 col-md-4 mb-2">
                                                  <small className="text-muted">Reasoning</small>
                                                  <div className="fw-bold text-success">20</div>
                                             </div>
                                             <div className="col-6 col-md-4 mb-2">
                                                  <small className="text-muted">Mathematics</small>
                                                  <div className="fw-bold text-warning">20</div>
                                             </div>
                                             <div className="col-6 col-md-4 mb-2">
                                                  <small className="text-muted">Quantitative</small>
                                                  <div className="fw-bold text-info">20</div>
                                             </div>
                                             <div className="col-6 col-md-4 mb-2">
                                                  <small className="text-muted">General Awareness</small>
                                                  <div className="fw-bold text-danger">20</div>
                                             </div>
                                             <div className="col-6 col-md-4 mb-2">
                                                  <small className="text-muted">Total</small>
                                                  <div className="fw-bold text-dark">100</div>
                                             </div>
                                        </div>
                                   </div>

                                   <div className="d-grid">
                                        <button
                                             className="btn btn-primary btn-lg"
                                             onClick={handleStartQuiz}
                                             disabled={availableQuestions.length === 0}
                                        >
                                             🚀 Start Quiz
                                        </button>
                                   </div>

                                   <div className="mt-3 text-center">
                                        <small className="text-muted">
                                             Questions will be randomly selected from the chosen category
                                        </small>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default CategorySelector;