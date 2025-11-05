<template>
    <div class="film">
      <div class="top-header">
        <span>经历</span>
       </div>
       <div class="film-seat">
       <div class="film-list">
       <ul>
        <li v-for="(v,i) in filmlist" :key="v.path">
          <router-link :to="v.path">
            <span>{{v.title }}</span>
          </router-link>
        </li>
      </ul>
      </div>
     </div>
     <div class="film-img">
        <ul>
            <li>
                <img src="@/assets/images/wxslr.jpg" alt="">
                <div class="img-p">
                    <span>《闻香识女人》</span><br>
                    <b>导演：马丁·布莱斯特</b>
                    <p>《闻香识女人》（英文名：Scent of a Woman）制作于美国，是一部由马丁·布莱斯特执导，博·古德曼、乔瓦尼·阿尔皮诺等编剧，阿尔·帕西诺、克里斯·奥唐纳、加布里埃尔·安瓦尔等主演的剧情片。
                        该片翻拍自19...
                    </p>
                    <a href="">9.4</a>
                </div>
            </li>
            <li>
                <img src="@/assets/images/hjm.jpg" alt="">
                <div class="img-p">
                    <span>《本杰明·巴顿奇事》</span><br>
                    <b>导演：马丁·布莱斯特</b>
                    <p>《闻香识女人》（英文名：Scent of a Woman）制作于美国，是一部由马丁·布莱斯特执导，博·古德曼、乔瓦尼·阿尔皮诺等编剧，阿尔·帕西诺、克里斯·奥唐纳、加布里埃尔·安瓦尔等主演的剧情片。
                        该片翻拍自19...
                    </p>
                    <a href="">9.4</a>
                </div>
            </li>
            <li>
                <img src="@/assets/images/skllr.jpg" alt="">
                <div class="img-p">
                    <span>《时空恋旅人》</span><br>
                    <b>导演：马丁·布莱斯特</b>
                    <p>《闻香识女人》（英文名：Scent of a Woman）制作于美国，是一部由马丁·布莱斯特执导，博·古德曼、乔瓦尼·阿尔皮诺等编剧，阿尔·帕西诺、克里斯·奥唐纳、加布里埃尔·安瓦尔等主演的剧情片。
                        该片翻拍自19...
                    </p>
                    <a href="">9.4</a>
                </div>
            </li>
            <li>
                <img src="@/assets/images/xrcq.jpg" alt="">
                <div class="img-p">
                    <span>《夏日插曲》</span><br>
                    <b>导演：马丁·布莱斯特</b>
                    <p>《闻香识女人》（英文名：Scent of a Woman）制作于美国，是一部由马丁·布莱斯特执导，博·古德曼、乔瓦尼·阿尔皮诺等编剧，阿尔·帕西诺、克里斯·奥唐纳、加布里埃尔·安瓦尔等主演的剧情片。
                        该片翻拍自19...
                    </p>
                    <a href="">9.4</a>
                </div>
            </li>
        </ul>
     </div>
     </div>
     
</template>
<script>
export default{
  data(){
    return{
      filmlist:[
        {title:'看过的电影',path:'/film'},
        {title:'一起去过的地方',path:'/tour'}
      ]
    }
  }
}
</script>