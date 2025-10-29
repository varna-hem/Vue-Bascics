<template>
<div class="flex justify-center items-center h-screen bg-slate-500">
<div class ="bg-red-100 p-10 text-center  rounded-lg shadow-lg w-full max-w-lg">
  <h1 class="text-3xl mt-4 text-red-400 font-bold">Login </h1>
  <form>
    <div class="mt-4">
       <label for="email" class="block  mb-2 font-medium text-md text-left ">Email</label>
       <input
       v-model="email"
       id="email"
       type="email"
       placeholder="Enter Your Email"
       class="w-full rounded-md p-2 border border-black-100 focus:ring-1 focus:ring-red-300"
       required
       />
    </div>
    <div class="mt-4">
       <label for="password" class=" block  mb-2 text-md text-left ">Password</label>
       <input
       v-model="password"
       id="password"
       type="password"
       placeholder="Enter Your Password"
       class="w-full rounded-lg p-2 border border-black-100 focus:ring-1 focus:ring-red-300"
       required
       />
       </div>
         <div class="mt-4">
        <p class="text-sm text-right text-black hover:text-red-300 pointer:cursor ">
            Forgot-Password?
         <a href="#" class="text-black-100"> </a> </p>
         </div>
       
       <button type="submit" class=" w-full mt-4  mb-4 px-4 py-2 bg-red-400 text-white rounded-md hover:bg-red-600">Login</button>
        
        <div>
        <p class="text-sm text-black text-center  ">
            Don't have an account?
         <router-link to="/SignUp" class="text-black-100">Sign Up</router-link>
         </p>
         </div>
  </form>
</div>
</div>
</template>

<script>
export default {
  name: "LoginPage",
  data() {
      return{
        email :"",
        password:"",
      }
  }
}

</script>

<style>

</style>
    