import React from 'react';

const mockData = Array(11).fill(0).map((_, i) => ({
    id: i + 1,
    name: '0000의 자료'
}));

const MaterialsTable = () => {
    return (
        <div className="w-full">
            <div className="flex flex-col">
                {mockData.map((item) => (
                    <div key={item.id} className="flex flex-wrap justify-between items-center gap-4 py-4 border-b border-gray-200">
                        <div className="flex items-center">
                            <span className="w-12 md:w-20 text-left text-gray-600 text-sm md:text-base">{item.id}</span>
                            <span className="text-brand-text font-medium text-sm md:text-base">{item.name}</span>
                        </div>
                        <button className="bg-[#1196a3] text-white font-bold py-2 px-5 rounded-md text-sm hover:opacity-90 transition-opacity w-full sm:w-auto">
                            자료 다운받기
                        </button>
                    </div>
                ))}
            </div>
            
        </div>
    );
};

export default MaterialsTable;
