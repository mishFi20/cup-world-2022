import Country from "./Country";

function Countries ({countries}) {
    return (
      <div id="container" className='grid grid-cols-[repeat(8,_90px)] justify-center gap-4'>
        {
          countries.map((country) => {
            return (
              <Country country={country} key={country.team.id}/>
            )
          })
        }
      </div>
    )
}

export default Countries;