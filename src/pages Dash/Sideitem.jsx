function Sideitem(props)
{
    return <>
    <div className="flex items-center m-5 text-1xl text-white">
    <i className={` ${props.icon}`}></i>
    <h1 className="ml-7">{props.name}</h1>
    
   </div>
   </>

}
export default Sideitem