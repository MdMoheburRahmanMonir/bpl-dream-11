
import { use } from 'react';
import { FaFlag, FaUserAlt } from 'react-icons/fa';

const BodyCard = ({ getdata, setGetbtn, getbtn }) => {
    const x = use(getdata);

    return (
        <div className='grid grid-cols-3 w-11/12 mx-auto  gap-8'>
            {
                x.map((i, ind) => {
                    const { playerImg, price, playerType, bowlingStyle, battingStyle, playerCountry, playerName, id } = i;
                    return (
                        <div className='shadow' key={ind}>
                            <figure className='w-11/12 mx-auto pt-4 '>
                                <img className='rounded-2xl w-full'
                                    src={playerImg}
                                    alt="Shoes" />
                            </figure>
                            <div className="card-body">
                                <div className='flex gap-1 items-center'>
                                    <FaUserAlt></FaUserAlt>
                                    <h2 className='font-bold'>{playerName}</h2>
                                </div>
                                <div className='flex justify-between items-center'>
                                    <div className='flex gap-1 items-center'>
                                        <FaFlag></FaFlag>
                                        <p>{playerCountry}</p>
                                    </div>
                                    <button className='btn'>{playerType}</button>
                                </div>
                                <div className='flex flex-col'>
                                    <div className="divider m-0"></div>
                                    <p className='font-bold'>Rating</p>
                                </div>
                                <section className='flex items-center w-full justify-between'>
                                    <p className='font-bold'>{bowlingStyle}</p>
                                    <span className='self-end'>{battingStyle}</span>
                                </section>
                                <div className='flex'>
                                    <p className='font-bold'>Price: ${price}</p>
                                    <button className='btn' onClick={() => setGetbtn([...getbtn, i])}>Choose Player</button>

                                </div>
                            </div>
                        </div>
                    )
                })
            }
        </div>
    );
};

export default BodyCard;