import React from 'react'

function HeroWorkExperient() {
    return (
        <div className="grid grid-cols-3 gap-8 mt-10 w-full max-w-lg">
            <div>
                <p className="text-xl font-bold">3</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Years of Code<br />experience</p>
            </div>
            <div>
                <p className="text-xl font-bold">10</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Completed<br />projects</p>
            </div>
            <div>
                <p className="text-xl font-bold">15+</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Tech Stack<br />Mastered</p>
            </div>
        </div>
    )
}

export default HeroWorkExperient