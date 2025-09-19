import { useState } from 'react';
import './App.css';

export default function App() {

    const [choices, setChoices] = useState([]); //holds text and weight
    const [option, setOption] = useState('');
    const [weightInput, setWeightInput] = useState('1'); // default weight is 1
    const [selectedIndex, setSelectedIndex] = useState(null);

    //helper function
    const parseWeight = (s) => {
        const n = Number(s); //converts s into a number constructor
        return Number.isFinite(n) ? n : NaN;
    };

    // Event handler functions
    // Runs when you click add
    const handleAdd = () => {
        const text = option.trim();
        const w = parseWeight(weightInput);
        if (!text) return;
        if (!Number.isFinite(w) || w <= 0) {
            alert('Weight must be a positive number.');
            return;
        }

        const next = [...choices, { text, weight: w }];
        setChoices(next);
        setOption('');
        setWeightInput('1');
        setSelectedIndex(next.length - 1);
    };

    // delete item
    const handleRemove = () => {
        if (selectedIndex === null) return;
        const next = choices.filter((_, i) => i !== selectedIndex);
        setChoices(next); //save array to update ui
        setSelectedIndex(next.length ? Math.min(selectedIndex, next.length - 1) : null);
    };

    // Decide: weighted random pick
    const handleDecide = () => {
        if (choices.length === 0) return;

        const valid = choices.filter((c) => c.weight > 0);
        if (valid.length === 0) {
            alert('Please set a positive weight when adding.');
            return; // if no valid weight, will alert and stop.
        }

        const total = valid.reduce((sum, c) => sum + c.weight, 0); //sum of weights
        let r = Math.random() * total;
        let idxInValid = 0;
        for (; idxInValid < valid.length; idxInValid++) { // Chooses based on weight
            r -= valid[idxInValid].weight;
            if (r <= 0)
                break;
        }
        const pickedText = valid[Math.min(idxInValid, valid.length - 1)].text; // Reads the picked items .text
        const realIndex = choices.findIndex((c) => c.text === pickedText);
        setSelectedIndex(realIndex); // Updates selectedIndex to picked choice
        alert(`You should: ${pickedText}`);
    };

    return (
        <div className="page">
            <div className="panel">
                <h1 className="title">Choose!</h1>

                <div className="row">
                    <label className="label">Choices</label>
                    <select
                        className="list"
                        size={8}
                        value={selectedIndex ?? ''}
                        onChange={(e) => {
                            const v = e.target.value;
                            setSelectedIndex(v === '' ? null : Number(v));
                        }}
                    >
                        {choices.map((c, i) => (
                            <option key={i} value={i}>
                                {c.text} (w: {c.weight})
                            </option>
                        ))}
                    </select>
                </div>

                <div className="row">
                    <label htmlFor="option" className="label">Option:</label>
                    <input
                        id="option"
                        className="input"
                        type="text"
                        value={option}
                        onChange={(e) => setOption(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                    />
                </div>

                <div className="row">
                    <label htmlFor="weight" className="label">Weight:</label>
                    <input
                        id="weight"
                        className="input"
                        type="number"
                        min="0"
                        step="0.1"
                        value={weightInput}
                        onChange={(e) => setWeightInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                        placeholder="e.g., 1, 2, 0.5"
                    />
                </div>

                <div className="buttons">
                    <button className="btn" onClick={handleAdd} disabled={!option.trim()}>
                        Add
                    </button>
                    <button className="btn" onClick={handleRemove} disabled={selectedIndex === null}>
                        Remove
                    </button>
                    <button className="btn primary" onClick={handleDecide} disabled={choices.length === 0}>
                        Decide
                    </button>
                </div>
            </div>
        </div>
    );
}
