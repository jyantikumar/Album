import React, { useEffect, useState } from 'react';

function FetchImages() {
    const [images, setImages] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchImages = async () => {
            try {
                setError(null);

                const response = await fetch('https://jsonplaceholder.typicode.com/photos?_limit=10');
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                setImages(data);
                console.log("Fetched images:", data);
            } catch (err) {
                console.error("Error fetching images:", err);
                setError(err.message || "Failed to load images.");
                setImages([]);
            } 
        }; 
        
        fetchImages();

        return () => {
            console.log("🧹FetchImages component unmounted. Cleanup done");
        }; 
    }, []);


    return ( 
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <h1 className="text-4xl font-extrabold mb-8 text-center text-gray-900 border-b-4 border-indigo-500 pb-2">
                Image Gallery (10 Items) 📷
            </h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {images.map(image => (
                    <div 
                        key={image.id} 
                        className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden border border-gray-100"
                    >
                        <img 
                            src={image.thumbnailUrl} 
                            alt={image.title} 
                            className="w-full h-auto object-cover aspect-square" 
                        />
                        
                        <div className="p-4">
                            
                            <p className="text-sm font-semibold text-indigo-600 mb-2">
                                <span className="font-bold text-gray-700">Album ID:</span> {image.albumId} | 
                                <span className="font-bold ml-3 text-gray-700">ID:</span> {image.id}
                            </p>

                            <h2 
                                className="text-md font-medium text-gray-800 leading-snug line-clamp-2" 
                                title={image.title}
                            >
                                {image.title}
                            </h2>
                            
                            <a 
                                href={image.url} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-xs text-blue-500 hover:text-blue-700 mt-3 block truncate font-mono"
                            >
                                View Full Image (URL)
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default FetchImages;