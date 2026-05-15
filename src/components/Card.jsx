import img from '../../BPL-dream-11-resource/assets/banner-main.png'; 
const Card = () => {
    return (
        <div className={`w-11/12 mx-auto items-center flex flex-col space-y-2 bg-linear-to-bl text-white rounded-3xl to-purple-300 via-black from-yellow-100  p-12`} >
            <img src={img} alt="" /> 
            <h2 className='text-4xl font-bold'>Assemble Your Ultimate Dream 11 Cricket Team</h2>
            <p className='text-gray-300'>Beyond Boundaries Beyond Limits</p>
            <button className=' bg-yellow-300 text-black px-4 py-2 rounded-2xl border-2 border-black-300 btn btn-outline btn-warning'> Claim Free Credit </button>
        </div>
    );
};

export default Card;