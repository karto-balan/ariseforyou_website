import React from 'react';
import '../../assets/styles/ProgramTimeline.css';

const timelineData = [
    { id: '01', status: 'ESB Registration Window', startDate: '10th August 2025', endDate: '30th October 2025' },
    { id: '02', status: 'Learning Duration', startDate: '1st September 2025', endDate: '14th December 2025' },
    { id: '03', status: 'Project Idea Submission', startDate: '15th December 2025', endDate: '31st January 2026' },
    { id: '04', status: 'Evaluation + Shortlisting', startDate: '1st February 2026', endDate: '15th February 2026' },
    { id: '05', status: 'Semi-finals / Regionals', startDate: '15th February 2026', endDate: '28th February 2026' },
    { id: '06', status: 'Shortlisting of Finalists', startDate: '1st March 2026', endDate: '8th March 2026' },
    { id: '07', status: 'Grand Finale', startDate: '12th March 2026', endDate: '13th March 2026' },
];

const ProgramTimelines = () => {
    return (
        <div className="timeline-container">
            <h2 className="timeline-title font-bold">Program Timelines</h2>
            
            <div className="timeline-table">
                {/* Table Header */}
                <div className="timeline-header font-bold">
                    <div className="header-status">Status</div>
                    <div className="header-date">Start Date</div>
                    <div className="header-date">End Date</div>
                </div>

                {/* Table Body */}
                {timelineData.map((item) => (
                    <div className="timeline-row font-bold" key={item.id}>
                        <div className="cell-status">
                            <span className="row-number">{item.id}</span>
                            {/* This is the new vertical line */}
                            <div className="vertical-separator"></div>
                            <span className="status-text font-bold"style={{ fontWeight: 600}}>{item.status}</span>
                        </div>
                        <div className="cell-date  font-medium">{item.startDate}</div>
                        <div className="cell-date  font-medium">{item.endDate}</div>
                    </div>
                ))}
                 <div className="timeline-row"></div>
            </div>
            <div className='rg-paragraph-list font-medium'>
                Only students who successfully receive the ESB course completion certificate will be eligible to apply for the ARISE FOR YOU™ Business Challenge. 
            </div>
        </div>
    );
};


export default ProgramTimelines;