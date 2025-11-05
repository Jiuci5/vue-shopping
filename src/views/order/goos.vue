<template>
    <div class="top">
      <div class="top-header">
        <span>订单结算</span>
      </div>
      <div class="goos-body">
        <div class="goos">
          <p class="goos-p">订单详情</p>
          <div class="goos-list">
            <ul>
              <li style="height: 150px;" class="goos-top">
                <img src="@/assets/images/logo.jpg" alt="">
                <div class="li-box">
                <span>商品名字（示例数据）</span>
                <b>仅供展示</b>
                <a href="">0.01￥</a>
              </div>
              </li>
              <li style="height: 250px;" class="goos-cente">
                <p>详细信息</p>
                <ul>
                  <li>订单编号：:202311008893</li>
                  <li>天猫积分：获得100点积分</li>
                  <li>创建时间：xxxx-xx-xx</li>
                  <li>付款时间：xxxx-xx-xx</li>
                </ul>
              </li>
              <li style="height: 100px;" class="goos-btu">
                <button @click="btn">提交</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </template>

  <script>
export default{
 methods:{
  btn(){
    alert('您已提交订单')
  }
 }
}
</script>