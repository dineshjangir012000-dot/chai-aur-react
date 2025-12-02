import React from 'react';

function Card ({userName , btntext = 'visit me'}) {
    // console.log("Props :" , props);
    console.log(userName);
    return ( <div className="mx-auto max-w-md overflow-hidden rounded-xl bg-white shadow-md md:max-w-2xl">
  <div className="md:flex">
    <div className="md:shrink-0">
      <img
        className="h-48 w-full object-cover md:h-full md:w-48"
        src="https://images.pexels.com/photos/34101421/pexels-photo-34101421.jpeg"
        alt="Modern building architecture"
      />
    </div>
    <div className="p-8">
      <div className="text-sm font-semibold tracking-wide text-indigo-500 uppercase">Company:  {userName}</div>
      <a href="#" className="mt-1 block text-lg leading-tight font-medium text-black hover:underline">
        {btntext } :  accommodation for your team
      </a>
      <p className="mt-2 text-gray-500">
        Looking to take your team away on a retreat to enjoy awesome food and take in some sunshine? We have a list of
        places to do just that.
      </p>
    </div>
  </div>
</div> 
)
}

export default Card;
