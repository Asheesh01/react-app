import React from "react";


export default function ProgressBar({ current, total }) {
const percentage = (current / total) * 100;


return (
<div className="w-full bg-gray-200 h-3 rounded">
<div
className="bg-blue-500 h-3 rounded"
style={{ width: `${percentage}%` }}
></div>
</div>
);
}