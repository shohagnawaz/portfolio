import { assets, serviceData } from '@/assets/assets';
import Image from 'next/image'

const Services = () => {
  return (
    <div id='services' className='w-full px-[12%] py-10 scroll-mt-20'>
      <h4 className='text-center mb-2 text-lg font-Ovo'>What I Offer</h4>
      <h2 className='text-center text-5xl font-Ovo'>My Services</h2>

      <p className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
        I am Frontend Developer from Dhaka, Bangladesh with 1 year of experience in companies like Webon Pre-Press Services Ltd.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 my-10">
        {
          serviceData.map(({icon, title, description, link}, index) => (
            <div key={index}
            className="border border-gray-400 rounded-lg px-6 py-8 sm:px-8 sm:py-10 cursor-pointer hover:-translate-y-1 hover:shadow-lg hover:bg-[#fcf4ff] duration-500"
            >
              <Image src={icon} alt="" className="w-10"/>
              <h3 className="my-4 text-base sm:text-lg text-gray-700">{title}</h3>
              <p className='text-gray-600 text-sm leading-5'>
                {description}
              </p>
              <a href={link} className='flex items-center gap-2 text-sm mt-5'>
                Read More <Image src={assets.right_arrow} alt="" className="w-4" />
              </a>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Services;