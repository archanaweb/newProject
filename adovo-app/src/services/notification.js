import toast from 'react-hot-toast';

export const notifyAlert = (message) => {
  console.log('errorAlert', message);
    toast(message, {
        duration: 4000,
        position: 'top-center',
        style: {
        },
        className: 'notifyAlert toastNotification',
        icon: 'ℹ',       
      });
}

export const notifySuccess = (message) => {
  console.log('errorMessage', message);
    toast.success(message, {
        duration: 4000,
        position: 'top-center',
        style: {
        },
        className: 'notifySuccess toastNotification',
        // Custom Icon
        icon: '✓',
      });
}

export const notifyError= (message) => {
  console.log('errorMessage', message);
    toast.error(message, {
        duration: 4000,
        position: 'top-center',
        style: {
        },
        className: 'notifyError toastNotification',
        // Custom Icon
        icon: '⚠️',
      });
}