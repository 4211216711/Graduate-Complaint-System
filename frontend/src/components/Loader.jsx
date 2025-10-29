import { ClipLoader } from "react-spinners";


export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-screen">
    <ClipLoader color="#36d7b7" size='50px' />
  </div>
  )
}
