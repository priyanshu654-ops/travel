import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');

  const places = [
    // Pilgrimage
    {
      id: '1',
      name: 'Kedarnath',
      location: 'Rudraprayag District',
      image: 'https://imgs.search.brave.com/_7KZNAfS_jEKQcvZMVYKWmDnkszJ1GaZ1m46GQ_mxDA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y2hhcmRoYW0tdG91/cnMuY29tL3dwLWNv/bnRlbnQvdXBsb2Fk/cy8yMDE4LzAyL2tl/ZGFybmF0aC10b3Vy/LmpwZw',
      category: 'pilgrimage',
    },
    {
      id: '2',
      name: 'Badrinath',
      location: 'Chamoli District',
      image: 'https://imgs.search.brave.com/e4XFMc_gbewq-Gce75u2oKYt56y0t-6DMSOmxDIiCmM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy9l/L2U5L0JhZHJpbmF0/aC5qcGc',
      category: 'pilgrimage',
    },
    {
      id: '3',
      name: 'Gangotri',
      location: 'Uttarkashi District',
      image: 'https://imgs.search.brave.com/zM2fWeqigz_VprHNo5sxEwHvIk4Mr6xyWrYQw07Pev0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNDgz/MzgzOTQ0L3Bob3Rv/L2dhbmdvdHJpLXV0/dGFyYWtoYW5kLWlu/ZGlhLXRoZS12ZXJ5/LWltcG9ydGFudC1w/aWxncmltYWdlLXBs/YWNlLWZvci1oaW5k/dXMtYW5kLWJ1ZGRo/aXN0cy1pcy5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9Q3V6/WkRkM2dvZHV0azdx/VGVoWmVlMlZ6dk91/Qk1pcE5zT3EzTWFo/M3ZkND0',
      category: 'pilgrimage',
    },
    // Family-friendly
    {
      id: '4',
      name: 'Nainital',
      location: 'Nainital District',
      image: 'https://www.savaari.com/blog/wp-content/uploads/2022/09/Safari_at_Rajaji_National_Park_Haridwar_11zon.jpg',
      category: 'family-friendly',
    },
    {
      id: '5',
      name: 'Jim Corbett National Park',
      location: 'Nainital District',
      image: 'https://imgs.search.brave.com/pgDhR521dOFV6U4hk582-LcPesITkwn-4nlNMgaCKPc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTE2/MDE1MjI0NC9waG90/by9lbGVwaGFudC1o/ZWFyZC5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9WS03bWY0/UjFoOTZyLWxYZUdh/cXduaWQybUtsd1B0/SlFSamdrN2RkbHE1/MD0',
      category: 'family-friendly',
    },
    {
      id: '6',
      name: 'Haridwar',
      location: 'Haridwar District',
      image: 'https://imgs.search.brave.com/kwzYzHWnrdKGKI2SZBntOTX6KC1iaG0XAz0y1eFNfDo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvOTE2/MzAyMTMwL3Bob3Rv/L3Blb3BsZS10YWtl/LXNlbGZpZS1hdC1o/YXIta2ktcGF1cmkt/aW4taGFyaWR3YXIt/dXR0cmFraGFuZC1p/bmRpYS1vbi04dGgt/ZmViLTIwMTgtYWNj/b3JkaW5nLXRvLmpw/Zz9zPTYxMng2MTIm/dz0wJms9MjAmYz0t/LTRZT3lreWVtZmV5/OUt5Y21tbGMtRmxB/czlDU29nQjBsUE5W/Zk4xYktRPQ',
      category: 'family-friendly',
    },
    // Nature eco parks
    {
      id: '7',
      name: 'Valley of Flowers',
      location: 'Chamoli District',
      image: 'https://imgs.search.brave.com/Dy7gC7Qou6VnEX7A_IQuE4-DkYxKVBIUBsa-LqhJ41w/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzMwL2Mw/L2E1LzMwYzBhNTVj/NTA2NjU3MTNkNDcw/YmFjNjhmYWQ3NGE0/LmpwZw',
      category: 'nature-eco-parks',
    },
    {
      id: '8',
      name: 'Rajaji National Park',
      location: 'Haridwar District',
      image: 'https://imgs.search.brave.com/RAkGalb3ChNu_ngcOb-Nf-i4KZ-GvRNivGw5AGpV6jc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jYW1w/aW5naW5yaXNoaWtl/c2guaW4vd3AtY29u/dGVudC91cGxvYWRz/LzIwMTcvMDMvcmFq/YWppLXBhcmstZWxl/cGhhbnQuanBn',
      category: 'nature-eco-parks',
    },
    {
      id: '9',
      name: 'Nanda Devi National Park',
      location: 'Chamoli District',
      image: 'https://imgs.search.brave.com/gIDDMKpiwJjJwHDhdDb3pUN97gO0El24r3KJ4SpwpLs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9kM3Nm/dGxnYnR1c21udi5j/bG91ZGZyb250Lm5l/dC9ibG9nL3dwLWNv/bnRlbnQvdXBsb2Fk/cy8yMDI0LzExL05h/bmRhLURldmktTmF0/aW9uYWwtUGFyay1D/b3Zlci1QaG90by04/NDB4NDI1LmpwZw',
      category: 'nature-eco-parks',
    },
    // Adventure
    {
      id: '10',
      name: 'Mussoorie',
      location: 'Dehradun District',
      image: 'https://imgs.search.brave.com/rtozieA9gcS5-h3L406FWghkxwFDpqCnfLeFKzqAe58/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMuaW5kaWEuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDI0/LzEwL2Vjby1mcmll/bmRseS1NdXNzb29y/aWUuanBnP2ltcG9s/aWN5PU1lZGl1bV9X/aWR0aG9ubHkmdz0z/MTAmaD0xODA',
      category: 'adventure',
    },
    {
      id: '11',
      name: 'Auli',
      location: 'Chamoli District',
      image: 'https://imgs.search.brave.com/1HOkqXqbKVPczXMUaaC_YHxwXvTmJk4sj58sXO8v0wA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ibHVl/cG9wcHlob2xpZGF5/cy5jb20vd3AtY29u/dGVudC91cGxvYWRz/LzIwMTQvMTIvQXJ0/aWZpY2lhbC1MYWtl/LWluLUF1bGkuanBn',
      category: 'adventure',
    },
    {
      id: '12',
      name: 'Rishikesh',
      location: 'Tehri Garhwal District',
      image: 'https://imgs.search.brave.com/KuMUOMclgQEpH_wVWVgDYWuS-nEnpMtj1ueuWestH-Q/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90LmV1/Y2RuLmluL3RvdXJp/c20vbGcvcmlzaGlr/ZXNoLTM2NDc0ODAu/d2VicA',
      category: 'adventure',
    },
  ];

  let filteredPlaces = places;
  if (category) {
    filteredPlaces = places.filter((place) => place.category === category);
  }

  return NextResponse.json(filteredPlaces);
}
