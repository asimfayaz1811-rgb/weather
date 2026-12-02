import {useEffect,useState} from 'react';
import Globe from 'react-globe.gl';
export default function EarthGlobe({weather}){
 const [size,setSize]=useState(390);
 useEffect(()=>{const resize=()=>setSize(Math.min(470,Math.max(260,document.querySelector('.earth-stage')?.clientWidth||390)));resize();window.addEventListener('resize',resize);return()=>window.removeEventListener('resize',resize)},[]);
 const marker=weather?[{lat:weather.coord.lat,lng:weather.coord.lon,name:weather.name}]:[];
 return <div className="earth-stage"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><Globe width={size} height={size*.86} backgroundColor="rgba(0,0,0,0)" globeImageUrl="https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg" bumpImageUrl="https://unpkg.com/three-globe/example/img/earth-topology.png" showAtmosphere atmosphereColor="#54c9f0" atmosphereAltitude={.18} showGraticules pointsData={marker} pointLat="lat" pointLng="lng" pointColor={()=>'#00eaff'} pointAltitude={.08} pointRadius={.65} pointLabel="name" enablePointerInteraction autoRotate autoRotateSpeed={.38}/><span className="earth-caption">● LIVE PLANET VIEW · DRAG TO ROTATE</span></div>
}
