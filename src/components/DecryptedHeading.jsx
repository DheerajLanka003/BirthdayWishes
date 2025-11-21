import { useEffect, useState } from "react";

export default function DecryptedHeading({ text }) {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";
    const [display, setDisplay] = useState("");

    useEffect(() => {
        let i = 0;

        const interval = setInterval(() => {
            setDisplay(
                text
                    .split("")
                    .map((char, index) => {
                        if (index < i) return char;
                        return letters[Math.floor(Math.random() * letters.length)];
                    })
                    .join("")
            );

            if (i >= text.length) clearInterval(interval);
            i += 1;
        }, 80);

        return () => clearInterval(interval);
    }, [text]);

    return (
        <h1
            style={{
                color: "white",
                fontSize: "clamp(1.8rem, 6vw, 4rem)",
                fontWeight: "800",
                letterSpacing: "2px",
                position: "relative",
                zIndex: 3,
                padding: "10px 20px",
                fontFamily: "'Cormorant Garamond', serif",   
            }}
        >
            {display}
        </h1>
    );
}
