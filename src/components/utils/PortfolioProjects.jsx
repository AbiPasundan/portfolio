import React from 'react'
import { FiExternalLink } from 'react-icons/fi'

function PortfolioProjects({ project }) {
    return (
        <div className="flex flex-col bg-slate-800 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-black/20 group">
            {/* Bagian Gambar */}
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="relative aspect-video overflow-hidden">
                <img src={project.img} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" />
                {/* Icon External Link muncul saat di-hover */}
                <div className="absolute top-4 right-4 bg-slate-900/70 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <FiExternalLink className="text-white w-5 h-5" />
                </div>
            </a>

            {/* Bagian Konten */}
            <div className="p-6 flex flex-col grow">
                <h3 className="text-white text-xl font-bold mb-1">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-6 grow">{project.description}</p>
                {/* Tech Stack Logos */}
                <div className="flex items-center gap-3 mt-auto">
                    {project.techStack.map((Icon, index) => (
                        <div key={index} className="p-2 bg-slate-700/50 rounded-full text-slate-300 hover:text-white hover:bg-slate-700 transition-colors" title="Tech Stack" >
                            <Icon className="w-5 h-5" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default PortfolioProjects