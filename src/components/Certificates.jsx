import React from "react";
import "./Certificates.css";

function Certificates() {
    const certificates = [
        {
            title: "Decode C++ with DSA Course",
            issuer: "Physics Wallah (PW)",
            date: "10 November 2025",
            link: "https://drive.google.com/file/d/18-NPBriBCJFG5BD_tCS8J8p7cGrrTdx2/view?usp=drivesdk",
        },
        {
            title: "TCS iON Career Edge - Young Professional Program",
            issuer: "TCS iON",
            date: "29 March 2025",
            link: "https://drive.google.com/file/d/1MmdV2kmqnaNaEKTgf64DQpI8ypA22xf4/view?usp=drivesdk",
        },
    ];

    return (
        <section className="certificates" id="certificates">
            <h2>My Certificates</h2>
            <p className="certificate-subtitle">
                Certifications and achievements
            </p>

            <div className="certificate-container">
                {certificates.map((certificate, index) => (
                    <div className="certificate-card" key={index}>
                        <h3>{certificate.title}</h3>
                        <p>{certificate.issuer}</p>
                        <p>{certificate.date}</p>

                        <a
                            href={certificate.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="view-certificate"
                        >
                            View Certificate
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Certificates;
