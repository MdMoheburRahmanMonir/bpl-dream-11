import React, { useState } from 'react';

const Body = () => {
    const [btn, btnChnger] = useState(false)
    return (
        <div className='w-11/12 mx-auto '>
            <div className='flex gap-3 justify-between py-4'>
                <h2 className='text-3xl font-bold'>Available Players</h2>
                <div className='flex gap-3'>
                    <button className={`btn  text-black ${btn?' btn':'bg-yellow-400'} rounded-2xl`} onClick={()=> btnChnger(false)}>Available</button>
                    <button className={`btn  text-black ${btn?'bg-yellow-400':' btn'} rounded-2xl`} onClick={()=> btnChnger(true)}>Selected (0)</button>
                </div>
            </div>
        </div>
    );
};

export default Body;