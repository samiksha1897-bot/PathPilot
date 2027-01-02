function Card({ title, description, skills }) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-3">
                {title}
            </h3>

            <p className="text-gray-600 mb-4">
                {description}
            </p>

            <p className="text-sm text-blue-700 font-medium">
                Skills: {skills}
            </p>

            <button className="mt-5 text-blue-600 font-semibold hover:underline">
                View Details →
            </button>
        </div>
    )
}

export default Card