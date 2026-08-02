import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const { scrollY } = useScroll();
    
    // تأثير بارالاكس خفيف عند التمرير
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    // نص الرسالة الموجهة لـ Marwan
    const fullText = "بص... أنا مش عارفة أبدأ منين، بس كل اللي عايزة أقوله إن حقك عليا. أنا عارفة إني زعلتك، وحاسة بده من طريقتك، وكل مرة بحس إن في حاجة اتغيرت بينا قلبي بيوجعني. يمكن معرفتش أوصل اللي جوايا صح، ويمكن غلطت في حقك وأنا مش واخدة بالي، بس والله ما كان قصدي أبدًا.\n\nأنا بجد وحشني إحساسنا زمان، وحشني كلامك معايا، وحشني إنك تحكيلي أي حاجة من غير تردد، وحشني ضحكتك معايا، وحتى هزارنا اللي كان على أبسط الحاجات. نفسي أرجع أشوفك بتكلمني بنفس الراحة ونفس الحنية، لأن وجودك في حياتي بيفرق معايا أكتر مما إنت متخيل.\n\nوعايزة أقولك حاجة... مهما الدنيا ضاقت بيك، أو حسيت إن كل حاجة واقفة ضدك، متفقدش الأمل. ربنا عمره ما بيضيع تعب حد، وكل حاجة ليها وقتها، وإن شاء الله الأيام الصعبة دي هتعدي. خدها بالراحة، ومتفكرش في كل حاجة مرة واحدة، واحدة واحدة وهتوصل بإذن الله.\n\nأنا مؤمنة بيك جدًا، ومؤمنة إنك تقدر تعمل أي حاجة بتحلم بيها، حتى لو إنت دلوقتي مش شايف ده. إنت أقوى بكتير من اللي إنت فاكره، وعشان كده متخليش أي إحباط يكسرك.\n\nولو في يوم حسيت إنك تعبت، أو مخنوق، أو حتى مش عايز تتكلم... افتكر بس إن أنا موجودة. موجودة أسمعك، وأهون عليك، وأفضل أقولك إن بكرة هيكون أحسن، لأن نفسي أشوفك مرتاح وفرحان.\n\nولو أنا كنت السبب في أي وجع ليك، فحقك عليا ألف مرة. سامحني، واديني فرصة أصلح اللي بينا. أنا مش عايزة غير إننا نرجع زي الأول، ويمكن أحسن كمان. لأنك بجد غالي عندي، وزعلك بيوجعني، وبحب أشوفك مبسوط حتى لو الدنيا كلها مش ماشية زي ما إنت عايز.\n\nوربنا يفرجها عليك من وسع، ويطمن قلبك، ويحققلك كل اللي نفسك فيه، ويعوضك عن أي تعب شوفته. وأنا هفضل دايمًا في ضهرك، وهفضل مؤمنة بيك حتى لو إنت في لحظة شكيت في نفسك. ♥♥♥♥♥♥♥";

    // منطق تأثير الكتابة التلقائية (Typewriter)
    const [displayedText, setDisplayedText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (currentIndex < fullText.length) {
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + fullText[currentIndex]);
                setCurrentIndex((prev) => prev + 1);
            }, 30); // سرعة الكتابة (يمكن تقليل الرقم لتسريعها)

            return () => clearTimeout(timeout);
        }
    }, [currentIndex, fullText]);

    const scrollToNext = () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth'
        });
    };

    return (
        <motion.section
            className="relative min-h-screen w-full flex flex-col items-center justify-center py-20 px-4 overflow-hidden text-white bg-[#030014] selection:bg-purple-500/30 font-sans"
        >
            {/* 1. الخلفية السينمائية المتطورة */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <motion.img
                    initial={{ scale: 1.2, filter: 'blur(10px)' }}
                    animate={{ scale: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2000"
                    className="w-full h-full object-cover opacity-40 scale-110"
                    alt="Background"
                />
                {/* Overlay Layers */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#030014]/90 via-[#030014]/75 to-[#030014]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent" />
            </div>

            {/* 2. جزيئات عائمة (Floating Dust) */}
            {[...Array(15)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white/20 rounded-full z-10 pointer-events-none"
                    initial={{ 
                        x: Math.random() * 2000 - 1000, 
                        y: Math.random() * 1000, 
                        opacity: 0 
                    }}
                    animate={{ 
                        y: [null, -1000], 
                        opacity: [0, 1, 0] 
                    }}
                    transition={{ 
                        duration: Math.random() * 10 + 10, 
                        repeat: Infinity, 
                        ease: "linear" 
                    }}
                />
            ))}

            {/* 3. المحتوى الرئيسي */}
            <motion.div style={{ y: y1, opacity }} className="z-20 flex flex-col items-center text-center max-w-4xl mx-auto my-auto">
                
                {/* الشارة العلوية */}
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mb-6 px-6 py-2 rounded-full border border-pink-500/20 bg-pink-500/5 backdrop-blur-md shadow-inner flex items-center gap-3"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
                    </span>
                    <span className="text-[10px] md:text-xs tracking-[0.4em] uppercase font-medium text-pink-200/90 font-arabic">
                        إلى أغلى ما أملك
                    </span>
                </motion.div>

                {/* الاسم */}
                <motion.h1
                    initial={{ letterSpacing: "0.3em", filter: "blur(12px)", opacity: 0 }}
                    animate={{ letterSpacing: "0.05em", filter: "blur(0px)", opacity: 1 }}
                    transition={{ duration: 1.2, ease: "circOut" }}
                    className="text-5xl md:text-8xl font-black leading-none mb-8"
                >
                    <span className="bg-clip-text text-transparent bg-gradient-to-t from-gray-300 via-white to-white drop-shadow-[0_0_35px_rgba(255,255,255,0.3)]">
                        Marwan
                    </span>
                </motion.h1>

                {/* حاوية رسالة الاعتذار والإنصات مع التأثير */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="relative w-full p-6 md:p-10 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl shadow-2xl text-right dir-rtl"
                >
                    <p className="text-sm font-arabic font-medium text-white/90 leading-[2.2] whitespace-pre-line">
                        {displayedText}
                        <motion.span
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="inline-block w-2 h-5 bg-pink-500 ml-1 rounded-sm align-middle"
                        />
                    </p>
                </motion.div>
            </motion.div>

            {/* 4. زر التمرير (Mouse Icon) */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="relative mt-12 z-20"
            >
                <button 
                    onClick={scrollToNext}
                    className="group flex flex-col items-center gap-4 transition-all duration-300"
                >
                    <span className="text-[9px] tracking-[0.5em] uppercase text-white/40 group-hover:text-pink-400 transition-colors font-arabic">إكتشف المزيد</span>
                    <div className="w-[26px] h-[45px] border-[1.5px] border-white/20 rounded-full p-1.5 flex justify-center group-hover:border-pink-500/50 transition-colors">
                        <motion.div 
                            animate={{ y: [0, 15, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-1 h-2 bg-pink-500 rounded-full shadow-[0_0_10px_#ec4899]"
                        />
                    </div>
                </button>
            </motion.div>

            {/* 5. المؤثرات الضوئية الجانبية */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#030014] to-transparent pointer-events-none" />
            <div className="absolute -left-[10%] top-[20%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse" />
            <div className="absolute -right-[10%] bottom-[10%] w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
        </motion.section>
    );
};

export default Hero;