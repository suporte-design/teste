<template>
    <section class="brands">
        <h4 class="text-center uppercase">Algumas marcas que confiam em nós</h4>
        <div class="brands-logos gap-10 grid sm:flex sm:justify-center">
            <div class="brand-logo">
                <img :src="simpleOrganicLogo" alt="" />
            </div>
            <div class="brand-logo">
                <img :src="basicoLogo" alt="" />
            </div>
            <div class="brand-logo">
                <img :src="boticarioLogo" alt="" />
            </div>
            <div class="brand-logo">
                <img :src="daveneLogo" alt="" />
            </div>
            <div class="brand-logo">
                <img :src="souqLogo" alt="" />
            </div>
            <div class="brand-logo">
                <img :src="idaLogo" alt="" />
            </div>
        </div>
    </section>
</template>
<script setup>
   import basicoLogo from '@/blog-lp/assets/brands/basico.png';
   import simpleOrganicLogo from '@/blog-lp/assets/brands/simple-organic.png';
   import boticarioLogo from '@/blog-lp/assets/brands/boticario.png';
   import daveneLogo from '@/blog-lp/assets/brands/davene.png';
   import souqLogo from '@/blog-lp/assets/brands/souq.png';
   import idaLogo from '@/blog-lp/assets/brands/ida.png';
</script>
<style scoped>
.brands {
    margin-top: 64px;
}

.brands h4 {
    margin: 0px auto 0px auto;
    max-width: 80%;
    letter-spacing: 2.52px;
    font-size: max(14px, min(3.5vw, 14px));
    text-transform: uppercase;
    line-height: 1.2;
}

.brands-logos {
    display: flex;
    flex-wrap: wrap; 
    align-items: center;
    justify-content: center; 
    gap: 40px;
    margin-top: 45px;
}

.brand-logo {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 110px;
    max-height: 20px;
}

ul {
    display: grid;
    gap: 16px;
}

@media ( min-width: 920px ) {
    .brands-logos {
        justify-content: space-between;
    }
}
</style>