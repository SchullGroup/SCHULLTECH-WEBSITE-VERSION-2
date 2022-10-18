export const handleRefresh = () => {
  if (window.location.pathname === '/') {
    // by calling this method react re-renders the component
    return setState({});
  }
};
