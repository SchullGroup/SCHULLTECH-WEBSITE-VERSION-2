This is an explanation of some steps we took in other to resolve GSAP animation bug in the [OurProducts.jsx](src/Pages/Home/OurProducts.jsx)

# The Problem

The React Strict mode in React 18 follow these step of `mount` >> `unmount` >> `mount` to ensure that all function are cleaned up. Unfortunately this affect the way GSAP was rendering animation. You can read more about the issue [here](https://greensock.com/forums/topic/31712-simple-opacity-fade-doesnt-work-in-react/#comment-158550).

Also the new `ReactDOM.createRoot` in [react 18](https://github.com/reactwg/react-18/discussions/5) also affects the way GSAP animation is rendered.

# The Solution

All these bugs were not encoutered when using the Legacy API in React 17. So we had 2 options

- Downgrade our application to react 17 by reinstalling the app as React 17 in the package.json
- Continue using the legacy `ReactDOM.render` in react 18, because the legacy [ReactDOM.render](https://github.com/reactwg/react-18/discussions/5#discussion-3385584) was still shipped with React 18

We simply use the second option so we don't have to deal with any reinstallation.

# What you need to know

- No change is required on your part as every other thing is working fine, except that you should not upgrade to React 18
- You might get a warning in the console similar to [this](https://reactjs.org/link/switch-to-createroot) in the console. This means the application is still working as though it's in React 17 and this warning is expected
