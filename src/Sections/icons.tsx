import DirectionsWalkIcon from "@mui/icons-material/DirectionsWalk";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import PoolIcon from "@mui/icons-material/Pool";

export const getTypeIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case "swimming":
      return <PoolIcon sx={{ color: "white" }} />;
    case "photo":
      return <CameraAltIcon sx={{ color: "white" }} />;
    case "hiking":
      return <DirectionsWalkIcon sx={{ color: "white" }} />;
    default:
      return <CameraAltIcon sx={{ color: "white" }} />;
  }
};
