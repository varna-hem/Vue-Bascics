<template>
   
  <div
    class="flex justify-center items-center h-screen bg-cover bg-center"
    :style="{ backgroundImage: backgroundStyle }"
  >
 <div class="bg-white p-10 text-center rounded-xl shadow-xl w-full max-w-lg">
    <h1 class="text-3xl font-bold text-blue-800">Create Account</h1>
    
    <div class="mt-4">
        <label class ="block text-md text-left mb-2 "> Enter First Name</label>
            <input 
            type="text" 
            placeholder="Enter First Name"
             class="w-full rounded-md p-2 border border-black-100 " 
             required
             />
    </div>
    <div class="mt-4">
        <label class="mb-2 block text-md text-left">Enter Last Name</label>
        <input
        type="text"
        placeholder="Enter Last Name"
        class="w-full rounded-md p-2 border border-black-100"
        required
        />
        <div class="mt-4">
            <label class="mb-2 block text-md text-left">Gender</label>
            <select
            v-model="Gender"
            class="w-full rounded-md p-2 border border-black-100">
            <option disabled value="">Select Gender</option>
            <option value="Male"> Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
            </select>
      </div>
      <div class="mt-4">
        <label class="block text-md mb-2 text-left">Date of Birth</label>
        <input
        v-model="dob"
        type="Date"
        placeholder="Enter Your DOB"
        class="w-full rounded-md p-2 border border-black-100"
        required
        />
      </div>
      <div class="mt-4">
        <label class="block text-md mb-2 text-left">Email</label>
        <input
        v-model="email"
        type="email"
        placeholder="Enter Your Email"
        class="w-full rounded-md p-2 border border-black-100"
        required
        />
      </div>
      <div>
        <label class="block text-md mb-2 text-left">Password</label>
        <input
        type="password"
        placeholder="Enter Your Password"
        class="w-full rounded-md p-2 border border-black-100"
        required
        />
      </div>
    </div>
    </div>
    </div>
    
</template>


<script>
import SignUp from "../assets/SignUp.jpeg"

export default {
  name: 'SignUp',
  data() {
    return {
      Gender: '',
      dob: '',
      email: '',
      backgroundStyle: `url(${SignUp})` 
    };
  }
};
</script>
<style >

</style>