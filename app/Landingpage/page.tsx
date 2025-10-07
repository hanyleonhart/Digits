import Navbar from '../components/Navbar';
import Image from "next/image";
import React from 'react'


function page() {
  return (
   <div className="bg-gradient-to-b from-[#3A0519] via-[#670D2F] to-[#EF88AD] h-850 w-full ">

      <Navbar />
{/* BUNGKUS SCREEN ATAS */}
<div className="flex flex-col">

  {/* BUNGKUS UNTUK TEKS SAMA FOTO IMUTQ */}
  <div className="flex items-center">
    
    {/* TULISAN UTAMA */}
    <div className="ml-25 mt-[-55px]">
      <h1 className="text-white font-semibold text-3xl mt-20">
        Hello, It's Me
      </h1>
      <h1 className="text-white font-semibold text-5xl">Hany Imut</h1>
      <h1 className="text-[#EF88AD] font-semibold text-3xl mt-2">
        And I am a Frontend Developer
      </h1>
      <h1 className="text-white font-medium text-xl mt-5">
        I am Currently Studying Frontend
      </h1>
    </div>

    {/* FOTO AQ YG IMUT */}
    <div className="w-[400px] h-[400px] rounded-full overflow-hidden border-[5px] border-[#EF88AD] ml-[320px] mt-16 shadow-[0_0px_80px_#ef88ad] relative">
      <Image
        src="/Asset/fany.png"
        alt="gambar"
        fill
        className="object-cover"
        priority
      />
    </div>
  </div>

  {/* EMPAT LINGKARAN */}
  <div className="p-3 flex mt-[-100px]">
    <div className="bg-[#A53860] h-15 w-15 rounded-full ml-21 border-3 border-[#EF88AD]"></div>
    <div className="bg-[#A53860] h-15 w-15 rounded-full ml-10 border-3 border-[#EF88AD]"></div>
    <div className="bg-[#A53860] h-15 w-15 rounded-full ml-10 border-3 border-[#EF88AD]"></div>
    <div className="bg-[#A53860] h-15 w-15 rounded-full ml-10 border-3 border-[#EF88AD]"></div>
  </div>

  {/* TOMBOL MORE ABOUT ME */}
  <div className="bg-[#EF88AD] h-15 w-60 rounded-full ml-25 mt-5 shadow-[0_0px_20px_#EF88AD] flex items-center justify-center 
    transition duration-300 transform hover:scale-105 hover:shadow-[0_0px_30px_#EF88AD]">
    <h1 className="text-2xl text-[#3A0519] font-semibold">More about me</h1>
  </div>

</div>

  {/*  PAGE SELANJUTNYA */}
<div className="flex item-center justify-between">

    {/* FOTO PALING IMUT */}
    <div className="ml-23 mt-50 ">
        <Image src="/Asset/imut.jpg" alt="gambar" width={300} height={300} className="rounded-full border-4 border-[#EF88AD] shadow-[0_0px_80px_#ef88ad] relative "></Image>
    </div>

{/* WORDS + BUTTON */}
<div className="p-3">
  <h1
    className="text-white font-semibold text-5xl mt-40 mr-170"
    style={{ textShadow: "0 4px 8px rgba(0,0,0,0.45)" }}
  >
    About <span className="text-[#ef88ad]">Me</span>
  </h1>
  <h1 className="text-white text-2xl mt-2 font-semibold">⚞ • ⚟</h1>
  <h1 className="text-white font-bold text-3xl mt-5">Alya Nurul Fany</h1>
  <h1 className="text-white font-medium text-2xl mt-3">
    "Seorang pecinta kucing yang selalu ingin tahu dan bersemangat dalam belajar.
  </h1>
  <h1 className="text-white font-medium text-2xl mt-3">
    Saya percaya bahwa setiap hari adalah kesempatan untuk tumbuh.
  </h1>
  <h1 className="text-white font-medium text-2xl mt-3">
    Di sini, saya berbagi perjalanan saya dalam main kucing.
  </h1>
  <h1 className="text-white font-medium text-2xl mt-3">
    Selamat datang di dunia kecil saya!"
  </h1>

  {/* TOMBOL MORE ABOUT ME */}
  <div className="bg-[#EF88AD] h-15 w-60 rounded-full mt-8 shadow-[0_0px_20px_#EF88AD] flex items-center justify-center 
    transition duration-300 transform hover:scale-105 hover:shadow-[0_0px_30px_#EF88AD]">
    <h1 className="text-2xl text-[#3A0519] font-semibold">More about me</h1>
  </div>
</div>
    </div>

    {/*HALAMAN KEDUA JUDUL*/}
<h1 className="text-white font-semibold text-5xl mt-40 text-center text-shadow-md">
  My <span className="text-[#F5BABB]">Services ☕︎</span>
</h1>


{/* KOTAK KOTAK HALAMAN KEDUA */}
<div className="p-3 flex justify-center space-x-8 mt-10">
  
  {/* Card 1: UI/UX Design */}
  <div className="w-[350px] h-auto p-6 bg-[#3A0519] rounded-2xl border border-[#FFFFFF] shadow-[0_0px_20px_#3A0519] flex flex-col items-center text-center transition-transform duration-300 transform hover:scale-105">
    <div className="text-[#F5BABB] text-5xl mb-4">
      &lt; &gt;
    </div>
    <h2 className="text-white text-3xl font-bold mb-2">UI/UX Design</h2>
    <p className="text-gray-400 text-base mb-6">
      I provide professional UI/UX design services focused on intuitive, aesthetic and functional user interfaces. I ensure designs that are visually appealing and effective in achieving your business goals for websites, mobile applications, and other digital platforms.
    </p>
    <button className="bg-[#F5BABB] text-[#3A0519] py-2 px-8 rounded-full font-medium transition duration-300 transform hover:scale-105">
      Contact me
    </button>
  </div>
  
  {/* Card 2: Graphic Design */}
  <div className="w-[350px] h-auto p-6 bg-[#3A0519] rounded-2xl border border-[#FFFFFF] shadow-[0_0px_20px_#3A0519] flex flex-col items-center text-center transition-transform duration-300 transform hover:scale-105">
    <div className="text-[#F5BABB] text-5xl mb-4">
      &#x261E;
    </div>
    <h2 className="text-white text-3xl font-bold mb-2">Graphic Design</h2>
    <p className="text-gray-400 text-base mb-6">
      I provide creative graphic design services that will bring your ideas to life into stunning visual masterpieces. I ensure each design is not only aesthetic, but also effective in conveying a message. I am ready to help you build a strong and memorable visual identity.
    </p>
    <button className="bg-[#F5BABB] text-[#3A0519] py-2 px-8 rounded-full font-medium transition duration-300 transform hover:scale-105">
      Contact me
    </button>
  </div>
  
  {/* Card 3: Frontend Dev */}
  <div className="w-[350px] h-auto p-6 bg-[#3A0519] rounded-2xl border border-[#FFFFFF] shadow-[0_0px_20px_#3A0519] flex flex-col items-center text-center transition-transform duration-300 transform hover:scale-105">
    <div className="text-[#F5BABB] text-5xl mb-4">
      &lt;/&gt;
    </div>
    <h2 className="text-white text-3xl font-bold mb-2">Frontend Dev</h2>
    <p className="text-gray-400 text-base mb-6">
      I offer frontend development services that focus on creating attractive and responsive user interfaces. With expertise in HTML, CSS, and JavaScript, I'm committed to ensuring that every project not only looks great, but also functions well across a variety of devices.
    </p>
    <button className="bg-[#F5BABB] text-[#3A0519] py-2 px-8 rounded-full font-medium transition duration-300 transform hover:scale-105">
      Contact me
    </button>
  </div>
</div>
  
  {/* HALAMAN 4 */}
<div className="mt-40">
  {/* My Skills Heading */}
  <div className="text-center mb-20">
    <h1 className="text-white font-semibold text-6xl">
      My <span className="text-[#F5BABB]">Skills</span>
    </h1>
  </div>
  
  {/* Skills Sections Container */}
  <div className="flex justify-center space-x-20">
    
    {/* Technical Skills Section */}
    <div className="w-[450px]">
      <div className="text-white text-2xl font-bold mb-10">
        <h2>Technical Skills</h2>
        <div className="w-40 h-1 bg-[#F5BABB] mt-2"></div>
      </div>
      
      {/* Skill 1: HTML */}
      <div className="mb-6">
        <div className="flex items-center text-white mb-2">
          <span className="text-3xl mr-2">
            <i className="devicon-html5-plain"></i>
          </span>
          <p className="text-lg">HTML</p>
          <p className="text-lg ml-auto">90%</p>
        </div>
        <div className="w-full h-2 bg-[#F5BABB]  rounded-full overflow-hidden">
          <div className="h-full bg-[#3A0519] rounded-full" style={{ width: '90%' }}></div>
        </div>
      </div>
      
      {/* Skill 2: CSS */}
      <div className="mb-6">
        <div className="flex items-center text-white mb-2">
          <span className="text-3xl mr-2">
            <i className="devicon-css3-plain"></i>
          </span>
          <p className="text-lg">CSS</p>
          <p className="text-lg ml-auto">60%</p>
        </div>
        <div className="w-full h-2 bg-[#F5BABB] rounded-full overflow-hidden">
          <div className="h-full bg-[#3A0519] rounded-full" style={{ width: '60%' }}></div>
        </div>
      </div>

      {/* Skill 3: Javascript */}
      <div className="mb-6">
        <div className="flex items-center text-white mb-2">
          <span className="text-3xl mr-2">
            <i className="devicon-javascript-plain"></i>
          </span>
          <p className="text-lg">Javascript</p>
          <p className="text-lg ml-auto">45%</p>
        </div>
        <div className="w-full h-2 bg-[#F5BABB] rounded-full overflow-hidden">
          <div className="h-full bg-[#3A0519] rounded-full" style={{ width: '45%' }}></div>
        </div>
      </div>
      
      {/* Skill 4: Python */}
      <div className="mb-6">
        <div className="flex items-center text-white mb-2">
          <span className="text-3xl mr-2">
            <i className="devicon-python-plain"></i>
          </span>
          <p className="text-lg">Python</p>
          <p className="text-lg ml-auto">50%</p>
        </div>
        <div className="w-full h-2 bg-[#F5BABB] rounded-full overflow-hidden">
          <div className="h-full bg-[#3A0519] rounded-full" style={{ width: '50%' }}></div>
        </div>
      </div>

      {/* Skill 5: React */}
      <div className="mb-6">
        <div className="flex items-center text-white mb-2">
          <span className="text-3xl mr-2">
            <i className="devicon-react-plain"></i>
          </span>
          <p className="text-lg">React</p>
          <p className="text-lg ml-auto">75%</p>
        </div>
        <div className="w-full h-2 bg-[#F5BABB] rounded-full overflow-hidden">
          <div className="h-full bg-[#3A0519] rounded-full" style={{ width: '75%' }}></div>
        </div>
      </div>
    </div>
    
    {/* Profesional Skills Section */}
    <div className="w-[450px] text-center">
      <div className="text-white text-2xl font-bold mb-10">
        <h2>Profesional Skills</h2>
        <div className="w-40 h-1 bg-[#F5BABB] mt-2 ml-[120px]"></div>
      </div>
      
      <div className="grid grid-cols-2 gap-y-10">
        {/* Skill 1: Creativity */}
        <div className="flex flex-col items-center">
          <div className="relative w-32 h-32">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle
                className="text-[#F5BABB] stroke-current opacity-30"
                strokeWidth="10"
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
              ></circle>
              <circle
                className="text-[#F5BABB] progress-ring__circle stroke-current"
                strokeWidth="10"
                strokeLinecap="round"
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                strokeDasharray="251.2"
                strokeDashoffset="25.12"
              ></circle>
              <text x="50" y="50" className="text-xl font-bold text-white" textAnchor="middle" alignmentBaseline="middle">
                90%
              </text>
            </svg>
          </div>
          <p className="text-white mt-2">Creativity</p>
        </div>
        
        {/* Skill 2: Communication */}
        <div className="flex flex-col items-center">
          <div className="relative w-32 h-32">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle
               className="text-[#F5BABB] stroke-current opacity-30"
                strokeWidth="10"
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
              ></circle>
                  <circle
                className="text-[#F5BABB] progress-ring__circle stroke-current"
                strokeWidth="10"
                strokeLinecap="round"
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                strokeDasharray="251.2"
                strokeDashoffset="50.24"
              ></circle>
              <text x="50" y="50" className="text-xl font-bold text-white" textAnchor="middle" alignmentBaseline="middle">
                80%
              </text>
            </svg>
          </div>
          <p className="text-white mt-2">Communication</p>
        </div>
        
        {/* Skill 3: Problem Solve */}
        <div className="flex flex-col items-center">
          <div className="relative w-32 h-32">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle
              className="text-[#F5BABB] stroke-current opacity-30"
                strokeWidth="10"
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
              ></circle>
              <circle
                className="text-[#F5BABB] progress-ring__circle stroke-current"
                strokeWidth="10"
                strokeLinecap="round"
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                strokeDasharray="251.2"
                strokeDashoffset="62.8"
              ></circle>
              <text x="50" y="50" className="text-xl font-bold text-white" textAnchor="middle" alignmentBaseline="middle">
                75%
              </text>
            </svg>
          </div>
          <p className="text-white mt-2">Problem Solve</p>
        </div>
        
        {/* Skill 4: TeamWork */}
        <div className="flex flex-col items-center">
          <div className="relative w-32 h-32">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle
              className="text-[#F5BABB] stroke-current opacity-30"
                strokeWidth="10"
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
              ></circle>
              <circle
                className="text-[#F5BABB] progress-ring__circle stroke-current"
                strokeWidth="10"
                strokeLinecap="round"
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                strokeDasharray="251.2"
                strokeDashoffset="37.68"
              ></circle>
              <text x="50" y="50" className="text-xl font-bold text-white" textAnchor="middle" alignmentBaseline="middle">
                85%
              </text>
            </svg>
          </div>
          <p className="text-white mt-2">TeamWork</p>
        </div>
      </div>
    </div>
    
  </div>
</div>

{/* HALAMAN LIMA */}
  <div className="  flex justify-center items-center py-20 px-40">
  {/* Left Section: Text and Social Links */}
  <div className="w-1/2 flex flex-col items-start text-white pr-20">
    <h1 className="text-6xl font-bold text-[#3A0519] mb-4">
      Contact Me
    </h1>
    <h2 className="text-2xl font-bold mb-4">
      Lets work together
    </h2>
    <p className="text-base text-white-400 mb-8 leading-relaxed">
      I'm glad you've visited my personal portfolio website! If you have any questions, suggestions, or would like to collaborate, please feel free to contact me through this form. I will endeavor to reply to your message as soon as possible.
    </p>

    {/* informasi aq */}
    <div className="mb-8">
      <div className="flex items-center mb-2">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-[#F5BABB] mr-3">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.25625a4.5 4.5 0 0 1-1.318 3.193L13.5 14.886c-.572.585-1.553.585-2.125 0L3.068 10.293A4.5 4.5 0 0 1 1.752 6.75M18.75 19.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM18.75 19.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM18.75 19.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" />
        </svg>
        <p className="text-white-400">fanyalya8@gmail.com</p>
      </div>
      <div className="flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-[#F5BABB] mr-3">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.314a2.25 2.25 0 0 0-2.25-2.25h-.124a2.25 2.25 0 0 1-2.25-2.25c0-.683.106-1.353.313-2.002.482-1.505-.704-3.07-2.454-3.07H8.25a2.25 2.25 0 0 1-2.25-2.25c0-.683.106-1.353.313-2.002.482-1.505-.704-3.07-2.454-3.07a2.25 2.25 0 0 0-2.25 2.25Z" />
        </svg>
        <p className="text-white-400">081809208710</p>
      </div>
    </div>
    
    {/* dibawahnya */}
    <div className="flex space-x-4">
      {/* ig aq */}
      <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center cursor-pointer transition duration-300 hover:bg-white hover:text-black">
        <i className="fa-brands fa-instagram text-2xl text-white hover:text-black"></i>
      </div>

      {/* nmr wa aq */}
      <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center cursor-pointer transition duration-300 hover:bg-white hover:text-black">
        <i className="fa-brands fa-whatsapp text-2xl text-white hover:text-black"></i>
      </div>
      {/* lingkaran */}
      <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center cursor-pointer transition duration-300 hover:bg-white hover:text-black">
        <i className="fa-brands fa-dribbble text-2xl text-white hover:text-black"></i>
      </div>
      {/* Lingkaran lg*/}
      <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center cursor-pointer transition duration-300 hover:bg-white hover:text-black">
        <i className="fa-brands fa-linkedin-in text-2xl text-white hover:text-black"></i>
      </div>
    </div>
  </div>
  
  {/* box kontak */}
  <div className="w-1/2 p-10  rounded-2xl shadow-xl flex flex-col space-y-8">
    <input type="text" placeholder="Enter Your Name" className="bg-[#3A0519] text-white p-4 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F5BABB]" />
    <input type="email" placeholder="Enter Your Email" className="bg-[#3A0519] text-white p-4 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F5BABB]" />
    <input type="text" placeholder="Enter Your Subject" className="bg-[#3A0519] text-white p-4 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F5BABB]" />
    <textarea
  placeholder="Enter Your Message"
  rows={4}
  className="bg-[#3A0519] text-white p-4 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F5BABB] resize-none"
/>

    <button className="bg-[#F5BABB] text-[#3A0519] py-4 rounded-full font-bold text-xl transition duration-300 transform hover:scale-105 shadow-[0_0px_20px_#F5BABB]">
      Submit
    </button>
  </div>
</div>
  
  
  
  
  </div>
  
  
  
  
  
  


  




    
  )
}

export default page;