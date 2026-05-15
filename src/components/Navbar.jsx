import React from 'react';
import logo from '../../BPL-dream-11-resource/assets/logo-footer.png';
import img from '../../BPL-dream-11-resource/assets/Currency@4x.png'; 


const Navbar = () => {
    return (
        <div>
            <nav className='w-11/12 mx-auto'>
                <div className="navbar bg-base-100 ">
                    <div className="flex-1">
                        <img src={logo} className='w-[70px]' alt="" />
                    </div>
                    <div className="flex ">
                        <div className='flex gap-10 items-center'>
                            <ul className='flex gap-10 text-gray-500'>
                                <li>Home</li>
                                <li>Fixture</li>
                                <li>Teams</li>
                                <li>Schedule</li>
                            </ul>
                            <p className='flex items-center gap-2 btn btn-outline rounded-2xl'>
                                <span>0</span>
                                <span>
                                    Coin
                                </span>
                                <span>
                                    <img src={img} className='h-5' alt="" />
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;