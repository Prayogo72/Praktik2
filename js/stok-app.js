new Vue({

  el:"#app",
  data:{
    search:"",
    stok: dummyData.stok
  },

  computed:{
    filteredStok(){
      return this.stok.filter(item =>
        item.judul
        .toLowerCase()
        .includes(this.search.toLowerCase())
      )
    }

  },

  watch:{
    search(value){
      console.log("Cari:", value)
    }
  }
})