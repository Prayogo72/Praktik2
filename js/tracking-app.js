new Vue({

  el:"#app",

  data:{
    nomorDO:"",
    hasil:null,
    dicari:false,
    tracking: dummyData.tracking
  },

  methods:{
    cariDO(){
      this.hasil = this.tracking[this.nomorDO]
      this.dicari = true
    }
  },

  watch:{
    nomorDO(value){
      console.log("DO:", value)
    }
  }
})
