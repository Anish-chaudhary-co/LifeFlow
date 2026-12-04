import { useState, useEffect } from "react";
import {
  FaTimes,
  FaMapMarkedAlt,
  FaPhone,
  FaMailBulk,
  FaCalendarAlt,
  FaTint,
  FaVenusMars,
  FaUser,
  FaCheck,
} from "react-icons/fa";

const RequestResponse = ({ setShowResponseDetail, request }) => {
  const [gettingResponse, setGettingResponse] = useState(false);
  const [responseDetail, setResponseDetail] = useState([]);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    let isMounted = true;
    const handleResponseData = async () => {
      setGettingResponse(true);
      setFeedback("");
      try {
        const response = await fetch(
          "http://localhost/LifeFlow/Blood-Donation/BackEnd/api/getUserDetail.php",
          {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              requestId: request.id,
            }),
          },
        );
        const text = await response.text();
        const result = JSON.parse(text);
        console.log(result);

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to get response.");
        }
        if (isMounted) {
          setResponseDetail(result.donorDetail);
          console.log(result);
        }
      } catch (error) {
        if (isMounted) {
          setFeedback(error.message || "Unable to get response.");
        }
      } finally {
        if (isMounted) {
          setGettingResponse(false);
        }
      }
    };
    handleResponseData();
    return () => {
      isMounted = false;
    };
  }, [request.id]);

  console.log(responseDetail);

  const handleAccept = async (request_id) => {
    try {
      const response = await fetch(
        "http://localhost/LifeFlow/Blood-Donation/BackEnd/api/requestAccepted.php",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: request_id,
          }),
        },
      );
      const result = await response.json();
      console.log(result);
      setShowResponseDetail(false);
    } catch (error) {
      console.error(error);
    }
  };
  const handleReject = async (request_id) => {
    try {
      const response = await fetch(
        "http://localhost/LifeFlow/Blood-Donation/BackEnd/api/requestRejected.php",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: request_id,
          }),
        },
      );
      const result = await response.json();
      console.log(result);
      setShowResponseDetail(false);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="flex justify-center items-center fixed inset-0 z-50 bg-black/70">
      <div className="max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white absolute shadow-2xl">
        <FaTimes
          className="absolute top-3 right-3 cursor-pointer"
          onClick={() => setShowResponseDetail(false)}
        />
        <h2 className="flex gap-4 mt-4 items-center mb-4 text-xl font-bold px-12 py-2">
          <FaTint size={40} color="red" /> Donor responses
        </h2>
        {gettingResponse && <p>Loading responses...</p>}
        {!gettingResponse && feedback && (
          <p role="alert" className="text-rose-600">
            {feedback}
          </p>
        )}
        {!gettingResponse &&
          !feedback &&
          responseDetail.map((donor) => (
            <div key={donor.id} className="">
              <hr className="text-rose-300" />

              {/* responses */}
              <div className="flex gap-4 md:gap-10 p-4 bg-slate-200">
                <div className="flex flex-col items-center gap-2">
                  <span className="flex items-center justify-center h-20 w-20 rounded-4xl border">
                    <FaUser size={60} />
                  </span>

                  <p> {donor.FullName}</p>

                  <span className="flex text-sm px-2 justify-center rounded-lg text-red-500 bg-rose-200">
                    <FaVenusMars size="20" />
                    {donor.Gender}
                  </span>
                </div>
                {/* for vertical line */}
                <div className="w-px h-60 bg-rose-400"></div>

                <div className="flex flex-col gap-2">
                  <p className="flex gap-6">
                    <span className="flex gap-3 items-center">
                      <FaCalendarAlt size="20" />
                      Date of birth:
                    </span>{" "}
                    {donor.DateOfBirth}
                  </p>
                  <p className="flex gap-6">
                    <span className="flex gap-3 items-center">
                      {" "}
                      <FaTint color="red" size="20" />
                      Blood group:
                    </span>{" "}
                    <span className="flex gap-3 items-center justify-center py-1 w-8 rounded-lg font-bold text-red-500 bg-rose-200">
                      {donor.BloodGroup}
                    </span>
                  </p>
                  <p className="flex gap-6">
                    <span className="flex gap-3 items-center">
                      <FaPhone size="20" /> Phone:
                    </span>{" "}
                    {donor.Phone}
                  </p>
                  <p className="flex gap-6">
                    <span className="flex gap-3 items-center">
                      {" "}
                      <FaMapMarkedAlt size="20" color="red" />
                      Patient address:
                    </span>{" "}
                    {donor.Address}
                  </p>
                  <p className="flex gap-6">
                    <span className="flex gap-3 items-center">
                      <FaMapMarkedAlt size="20" color="green" /> Donor address:
                    </span>{" "}
                    {donor.request_id}
                  </p>
                  <p className="flex gap-6">
                    <span className="flex gap-3 items-center">
                      <FaMailBulk size="20" /> Message:
                    </span>{" "}
                    {donor.message}
                  </p>
                </div>
              </div>
              <hr className="text-rose-300" />
              <div className="flex gap-4 justify-end p-2">
                <button
                  onClick={() => handleAccept(donor.request_id)}
                  className="flex gap-2 items-center py-2 px-8 bg-slate-400 rounded-2xl font-semibold hover:bg-rose-500"
                >
                  <FaTimes />
                  Accept
                </button>
                <button
                  onClick={() => handleReject(donor.request_id)}
                  className="flex gap-2 items-center py-2 px-8 bg-red-500  rounded-2xl text-white font-semibold hover:bg-rose-500"
                >
                  <FaCheck />
                  Reject
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default RequestResponse;
