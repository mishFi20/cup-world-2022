function Country ({country}) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-[65px] h-[65px] bg-white p-1 box-border flex items-center justify-center mb-[5px] [clip-path:polygon(50%_0%,100%_50%,50%_100%,0%_50%)]">
        <img src={country.team.logo} alt="flag" className="w-full h-full object-cover block [clip-path:polygon(50%_0%,100%_50%,50%_100%,0%_50%)]"/>
      </div>
      <div className="text-[#412c61] font-bold">
        {country.team.country}
      </div>
    </div>
  )
}

export default Country;