<template>
    <div class="img">
        <img v-for="(v,i) in imglist" :key="i" :src="v" alt="" v-show="n==i">
    </div>
</template>
<script>
 export default{
    data(){
        return{
            n:0,
            imglist:[
                require("@/assets/images/hh.jpg"),
                require("@/assets/images/hyzn.jpg"),
                require("@/assets/images/jsfh.jpg"),
                require("@/assets/images/td.jpg")

            ]
        }
    },
    mounted(){
        this.paly()
    },
    methods:{
            autoPlay(){
                this.n++;
                if(this.n==this.imglist.length){
                    this.n=0;
                }
            },
            paly(){
                setInterval(this.autoPlay,2000)
            }
        }
 }
</script>