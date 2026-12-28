import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);
  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        // Sign-out successful.
        navigate("/");
      })
      .catch((error) => {
        // An error happened.
        console.log(error);
        navigate("/error");
      });
  };

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
            photoURL: photoURL,
          }),
        );
        navigate;
        ("/browse");
      } else {
        // User is signed out
        dispatch(removeUser());
        navigate("/");
      }
    });
  }, []);
  return (
    <>
      <div
        className="absolute px-8 py-4
       bg-linear-to-b from-black z-10 w-full flex justify-between"
      >
        <img
          className="w-44"
          src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAS6l27Vlg_wxQ-yA9fRU5ACyEbvDusVWAvGSsm1FIsZ-I7pe9LWOTyLiZsiZnErgGXdsu47uK6pD6hEUP-KSSnGkP3XCE3mwQ21wKhpQXOyTYkX44jQUUpRDmdM8GLl8KfffPfJUTXk.svg"
          alt="logo"
        />
        {user && (
          <div className="flex p-2">
            <img
              className="w-12 h-12 rounded-2xl"
              src={user.photoURL}
              alt="User"
            />
            <button
              className="font-bold text-white px-2 cursor-pointer"
              onClick={handleSignOut}
            >
              (Sign Out)
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Header;
