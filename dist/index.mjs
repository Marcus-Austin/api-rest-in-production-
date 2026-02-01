import e from"express";import{createServer as o}from"http";var s=e(),n=o(s),r=process.env.PORT||3e3;n.listen(r,()=>{console.log(`Server is running on port ${r}`)});
