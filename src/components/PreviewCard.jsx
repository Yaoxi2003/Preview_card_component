import equilibriumImg from '../assets/images/image-equilibrium.jpg'
import iconClock from '../assets/images/icon-clock.svg'
import ee from '../assets/images/icon-ethereum.svg'
import iconView from '../assets/images/icon-view.svg'
import avatar from '../assets/images/image-avatar.png'


export default function PreviewCard() {
    return (
        // Main Container: Very dark blue background
        <div className='min-h-screen w-full flex justify-center items-center bg-[#0D192C]'>
            
            {/* Card Container: Dark blue card, rounded corners, shadow */}
            <div className='w-[350px] flex flex-col gap-6 bg-[#15263F] p-6 rounded-2xl shadow-2xl'>
                
                {/* --- Image Section with Overlay --- */}
                <div className='relative group cursor-pointer overflow-hidden rounded-xl'>
                    <img 
                        src={equilibriumImg} 
                        alt="A opal cube" 
                        className='w-full object-cover'
                    />
                    {/* Overlay: Cyan background with 50% opacity, centered eye icon */}
                    <div className='absolute inset-0 flex justify-center items-center bg-[#00FFF8]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                        <img src={iconView} alt="view icon" />
                    </div>
                </div>

                {/* --- Text Content --- */}
                <div className='flex flex-col gap-4'>
                    
                    {/* Title: White text, turns Cyan on hover */}
                    <h3 className='text-white text-[22px] font-semibold cursor-pointer hover:text-[#00FFF8] transition-colors duration-200'>
                        Equilibrium #3429
                    </h3>
                    
                    {/* Description: Soft blue text */}
                    <p className='text-[#8BACD9] font-light leading-relaxed'>
                        Our Equilibrium collection promotes balance and calm.
                    </p>
                    
                    {/* Price & Time Row */}
                    <div className='flex justify-between items-center'>
                        <div className='flex gap-2 items-center'>   
                            <img src={ee} alt="ETH logo" className='w-3 h-auto'/>
                            {/* Price: Cyan text */}
                            <p className='text-[#00FFF8] font-semibold text-[15px]'>0.041 ETH</p>
                        </div>
                        <div className='flex gap-2 items-center'>
                            <img src={iconClock} alt="Clock icon" className='w-4 h-4'/>
                            {/* Time: Soft blue text */}
                            <p className='text-[#8BACD9] text-[15px]'>3 days left</p>
                        </div>
                    </div>
                    
                    {/* --- Footer Author Section --- */}
                    {/* Border-top using a specific dark blue color */}
                    <div className='flex items-center gap-4 pt-4 border-t border-[#2E405A] mt-2'>
                        <img 
                            src={avatar} 
                            alt="Author avatar" 
                            className='w-8 h-8 rounded-full border border-white'
                        />
                        <p className='text-[#8BACD9] text-[15px]'>
                            Creation of{' '}
                            <span className='text-white cursor-pointer hover:text-[#00FFF8] transition-colors duration-200'>
                                Jules Wyvern
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}