import React, { useEffect, useState } from "react";


export default function Timer({ duration, onTimeout, resetTrigger }) {
const [timeLeft, setTimeLeft] = useState(duration);


useEffect(() => {
setTimeLeft(duration);
}, [resetTrigger, duration]);


useEffect(() => {
if (timeLeft <= 0) {
onTimeout();
return;
}
const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
return () => clearInterval(timer);
}, [timeLeft, onTimeout]);


return (
<div className="text-right text-sm text-gray-600">⏱ {timeLeft}s</div>
);
}