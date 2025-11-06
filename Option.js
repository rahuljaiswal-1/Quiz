// Option.js

import React, { Component } from 'react';

class Options extends Component {
    render() {
        const { options, selectedOption, onOptionChange } = this.props;

        return (
            <div className='options'>
                {options.map((option, index) => (
                    <div key={index} className="form-check mb-3 p-3 border rounded hover-option"
                        style={{
                            backgroundColor: selectedOption === option ? '#e3f2fd' : '#f8f9fa',
                            border: selectedOption === option ? '2px solid #2196f3' : '1px solid #dee2e6',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                        }}
                        onClick={() => onOptionChange({ target: { value: option } })}>
                        <input
                            type="radio"
                            name="option"
                            value={option}
                            checked={selectedOption === option}
                            onChange={onOptionChange}
                            className="form-check-input me-3"
                            id={`option-${index}`}
                        />
                        <label
                            className="form-check-label text-responsive w-100"
                            htmlFor={`option-${index}`}
                            style={{ cursor: 'pointer', fontSize: '1rem', lineHeight: '1.4' }}
                        >
                            <span className="fw-bold me-2">{String.fromCharCode(65 + index)}.</span>
                            {option}
                        </label>
                    </div>
                ))}
            </div>
        );
    }
}

export default Options;