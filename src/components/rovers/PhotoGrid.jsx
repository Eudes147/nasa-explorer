import PhotoCard from "./PhotoCard";
import PhotoModal from "./PhotoModal"; 
 
function PhotoGrid({ photos, date }) {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
      {photos.map((photo) =>{
        if(date == "tous"){
          return (
            <div key={photo.id}>
              <PhotoCard photo={photo} />
              <PhotoModal photo={photo} />
            </div>
          )
        }
        else if(photo.earth_date == date){
          return(
            <div key={photo.id}>
              <PhotoCard photo={photo} />
              <PhotoModal photo={photo} />
            </div>
          )
        }
      })}
    </div>
  );
}

export default PhotoGrid;   