import React from "react";


export default function QuestionCard({ question, options, currentAnswer, onSelect }) {
return (
<div className="p-4 rounded-lg shadow bg-white">
<h2 className="text-lg font-semibold mb-4">{question}</h2>
<div className="space-y-2">
{options.map((option, idx) => (
<button
key={idx}
onClick={() => onSelect(option)}
className={`w-full p-2 rounded border text-left transition
${currentAnswer === option ? "bg-blue-500 text-white" : "bg-gray-100 hover:bg-gray-200"}`}
>
{option}
</button>
))}
</div>
</div>
);
}