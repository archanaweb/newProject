import React, { useRef, useState } from 'react';
// import AvatarEditor from 'react-avatar-editor';
import { useDispatch } from 'react-redux';
import {
  closeProfileImage,
  showModal,
} from '../../redux/reducers/ui/modalSlice';
import { ProfileWrapper } from './Profile';

const ProfileImageUpload = () => {
  const [image, setImage] = useState(null);
  const [editedImage, setEditedImage] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [showControls, setShowControls] = useState(true);
  const editorRef = useRef();
  const dispatch = useDispatch();
  dispatch(showModal());

  const handleInputChange = (event) => {
    const file = event.target.files[0];
    setImage(file);
    setEditedImage(null); // Reset edited image if new image is uploaded
    setShowControls(true); // Show controls again after uploading new image
  };

  const handleImageUpload = () => {
    if (editorRef.current && image) {
      const canvas = editorRef.current.getImageScaledToCanvas();
      const editedImageUrl = canvas.toDataURL();
      console.log(editedImageUrl);
      setEditedImage(editedImageUrl);
      setShowControls(false); // Hide input and slider after upload
    }
  };

  const handleZoomChange = (event) => {
    setZoom(parseFloat(event.target.value));
  };

  const handleResetImage = () => {
    setImage(null);
    setEditedImage(null);
    setShowControls(true); // Show controls again after resetting the image
  };

  const handleUpdateChange = () => {
    if (editedImage) {
      // If image has already been edited, reset state to allow upload of new image
      setImage(null);
      setEditedImage(null);
      setShowControls(true); // Show controls for uploading new image
    } else {
      handleImageUpload(); // Otherwise, upload the image
    }
  };

  return (
    <ProfileWrapper
      className={showModal ? 'modal fade show' : 'modal fade'}
      id="largeModal"
      tabIndex="-1"
      role="dialog"
      aria-labelledby="basicModal"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content">
          <div className="modal-header flow-root">
            <h4 className="modal-title" id="myModalLabel">
              Profile Image Upload
            </h4>
            <button
              className="float-right border-0 px-1"
              onClick={() => dispatch(closeProfileImage())}
            >
              ❎
            </button>
          </div>
          <div className="modal-body">
            <div style={{ textAlign: 'center', display: 'relative' }}>
              <div
                style={{
                  width: '150px',
                  height: '150px',
                  overflow: 'hidden',
                  borderRadius: '10%',
                  margin: 'auto',
                }}
              >
                {editedImage ? (
                  <img
                    src={editedImage}
                    alt="Uploaded"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <div
                    style={{
                      backgroundColor: '#ccc',
                      width: '100%',
                      height: '100%',
                    }}
                  ></div>
                )}
              </div>
              <br />
              {!editedImage && (
                <div>
                  <h2>Upload Your Profile Image</h2>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleInputChange}
                    style={{ marginBottom: '20px' }}
                  />
                  {showControls && image && (
                    <div>
                      {/* <AvatarEditor
                        ref={editorRef}
                        image={image}
                        width={250}
                        height={250}
                        border={50}
                        color={[255, 255, 255, 0.6]} // RGBA
                        scale={zoom}
                        rotate={0}
                      /> */}
                      <br />
                      <input
                        type="range"
                        min="1"
                        max="2"
                        step="0.1"
                        value={zoom}
                        onChange={handleZoomChange}
                        style={{ width: '200px', marginTop: '10px' }}
                      />
                      <br />
                      <button
                        onClick={handleImageUpload}
                        style={{ marginTop: '20px' }}
                      >
                        Crop & Upload
                      </button>
                    </div>
                  )}
                </div>
              )}
              {editedImage && (
                <div>
                  <button
                    onClick={handleUpdateChange}
                    style={{ marginTop: '10px' }}
                  >
                    {image ? 'Change' : 'Upload'}{' '}
                    {/* Change button text based on whether image is being updated or uploaded */}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ProfileWrapper>
  );
};
export default ProfileImageUpload;
