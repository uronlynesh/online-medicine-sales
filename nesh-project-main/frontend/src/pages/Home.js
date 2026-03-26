import React, { useState } from 'react';

import { 
  Container, Grid, Typography, Button, Box, Paper, 
  Card, CardMedia, CardContent, CardActions, Chip, Stack, Divider,
  Dialog, DialogContent, IconButton, Fade, Backdrop
} from '@mui/material';
import { 
  ArrowForward, LocalShipping, VerifiedUser, SupportAgent, LocalOffer,
  AccessTime, ArrowRightAlt, Close
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

// --- IMPORT YOUR SAVED IMAGE HERE ---
import heroImage from '../hero2.png'; 

// --- BLOG DATA WITH FULL CLINICAL CONTENT ---
const BLOG_POSTS = [
  {
    id: 1,
    title: 'Boosting Your Immunity Naturally',
    excerpt: 'Discover the top 5 superfoods and habits that strengthen your body\'s defenses against seasonal bugs.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', 
    category: 'Nutrition',
    date: 'Oct 25, 2023',
    readTime: '5 min read',
    content: `
      <p><strong>Immunity is your body's first line of defense.</strong> In today's fast-paced world, maintaining a strong immune system is more important than ever. While no single food or supplement can cure or entirely prevent illness, certain dietary habits have been clinically proven to bolster your cellular defenses.</p>
      <br/>
      <h3>1. Vitamin C: The Classic Protector</h3>
      <p>Vitamin C is thought to increase the production of white blood cells, which are key to fighting infections. Because your body doesn't produce or store it, you need daily vitamin C for continued health. Excellent sources include citrus fruits, red bell peppers, and spinach. If dietary intake is insufficient, our pharmacy offers clinical-grade Vitamin C supplements.</p>
      <br/>
      <h3>2. The Gut-Immunity Connection</h3>
      <p>A staggering 70% of your immune system resides in your gut. A healthy microbiome is crucial for identifying and attacking foreign pathogens. Incorporating probiotics (like yogurt and kefir) and prebiotics (like garlic, onions, and bananas) fosters a robust intestinal environment.</p>
      <br/>
      <h3>3. Zinc: The Unsung Hero</h3>
      <p>Zinc plays a central role in the immune system. A mild deficiency can severely impact immune function, making you more susceptible to infections. Foods rich in zinc include oysters, beef, pumpkin seeds, and lentils. During flu season, a short course of zinc supplements can significantly reduce the duration of cold symptoms.</p>
      <br/>
      <p><em>Remember: Before starting any new supplement regimen, use our Live Consultation tool to speak with our pharmacists about potential interactions with your current medications.</em></p>
    `
  },
  {
    id: 2,
    title: 'The Future of Healthcare: Telehealth Explained',
    excerpt: 'How virtual consultations and digital prescriptions are making healthcare more accessible and safer than ever before.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Digital Health',
    date: 'Oct 24, 2023',
    readTime: '6 min read',
    content: `
      <p><strong>Telehealth is no longer the future; it is the present standard of care.</strong> Telehealth allows you to consult with certified doctors and pharmacists from the comfort of your home, breaking down geographical and logistical barriers to wellness.</p>
      <br/>
      <h3>How Our Live Pharmacy Helpdesk Works</h3>
      <p>We built WonderHealth on the premise that you shouldn't have to wait in a physical line just to ask a quick clinical question. Our live helpdesk connects you instantly to certified pharmacists.</p>
      <ul>
        <li><strong>Symptom Triage:</strong> Unsure if your rash requires a prescription cream or a simple over-the-counter antihistamine? Our pharmacists can assess symptoms live.</li>
        <li><strong>Medication Management:</strong> Mixing certain medications can lead to dangerous adverse effects. We provide live verification of your current regimen.</li>
        <li><strong>Digital Prescription Verification:</strong> You can securely upload your doctor's handwritten or PDF prescription directly to our portal for rapid approval and delivery.</li>
      </ul>
      <br/>
      <h3>The Security Standard</h3>
      <p>We utilize end-to-end encryption to ensure that your medical queries and prescription uploads remain strictly confidential, adhering to global healthcare data protection standards.</p>
    `
  },
  {
    id: 3,
    title: 'Decoding Skincare: What Actually Works?',
    excerpt: 'Confused by retinol, hyaluronic acid, and niacinamide? We break down the science behind the buzzwords.',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Dermatology',
    date: 'Oct 22, 2023',
    readTime: '8 min read',
    content: `
      <p><strong>The skincare aisle can be overwhelming.</strong> With thousands of products claiming miracle results, it is vital to look past the marketing and focus strictly on science-backed, dermatologically proven ingredients.</p>
      <br/>
      <h3>Retinoids: The Gold Standard of Anti-Aging</h3>
      <p>Retinol, a derivative of Vitamin A, is the most clinically studied anti-aging ingredient on the market. It works by accelerating cellular turnover—essentially forcing older skin cells to die and new, healthy cells to generate faster. This reduces fine lines, fades hyperpigmentation, and treats acne. However, it can cause severe dryness, so starting with a low concentration is critical.</p>
      <br/>
      <h3>Hyaluronic Acid: The Moisture Magnet</h3>
      <p>Unlike exfoliating acids, Hyaluronic Acid (HA) is a humectant. It naturally occurs in the human body and has the remarkable ability to hold 1,000 times its weight in water. Applying HA serums to damp skin pulls environmental moisture into the epidermis, instantly plumping the skin and reducing the appearance of dehydration lines.</p>
      <br/>
      <h3>Vitamin C: The Protective Shield</h3>
      <p>L-ascorbic acid (Vitamin C) is a potent antioxidant. It neutralizes free radicals created by UV exposure and urban pollution, preventing oxidative stress that leads to premature aging. It is best applied in the morning beneath a broad-spectrum SPF.</p>
      <br/>
      <p><em>Browse our Skincare section to find dermatologically tested serums and emollients vetted by our pharmacists.</em></p>
    `
  },
  {
    id: 4,
    title: 'The Science of Sleep & Mental Health',
    excerpt: 'Why getting 8 hours isn\'t just about energy—it\'s crucial for your emotional resilience and focus.',
    image: 'https://media.istockphoto.com/id/901219888/photo/woman-sleeping-in-her-bed.webp?a=1&b=1&s=612x612&w=0&k=20&c=MAaBOl9S20bu4vQegaSBDruMoHfB4scl_AfFasAZuc8=', 
    category: 'Mental Wellness',
    date: 'Oct 20, 2023',
    readTime: '7 min read',
    content: `
      <p><strong>Sleep is the foundation of cognitive function and emotional stability.</strong> While you rest, your brain is highly active, engaging in a complex process of cellular repair and memory consolidation.</p>
      <br/>
      <h3>The Emotional Processing Center</h3>
      <p>During REM (Rapid Eye Movement) sleep, your brain processes the emotional experiences of the day. A chronic lack of REM sleep leaves the amygdala—the brain's emotional center—hyperactive. This is why sleep deprivation is heavily linked to heightened anxiety, irritability, and an inability to manage stress.</p>
      <br/>
      <h3>Physical Restoration</h3>
      <p>Deep sleep, or slow-wave sleep, is when physical restoration occurs. Your pituitary gland releases growth hormones that stimulate tissue growth and muscle repair. Your immune system also relies heavily on deep sleep to produce cytokines, which help fight inflammation and infection.</p>
      <br/>
      <h3>Clinical Interventions for Insomnia</h3>
      <p>If you suffer from chronic insomnia, practicing strict sleep hygiene (no screens an hour before bed, maintaining a cool room temperature) is the first step. If over-the-counter aids like Melatonin are required, it is important to use them correctly to avoid disrupting your natural circadian rhythm. Consult our live pharmacy team for guidance on managing acute sleep disturbances.</p>
    `
  }
];

function Home() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  const handleShopClick = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    user ? navigate('/products') : navigate('/login');
  };

  const handleOpenPost = (post) => {
    setSelectedPost(post);
    setOpen(true);
  };

  const handleClosePost = () => {
    setOpen(false);
    setSelectedPost(null);
  };

  const features = [
    { icon: <LocalShipping fontSize="large" />, title: 'Fast Delivery', desc: 'Get your meds in 2 hours.' },
    { icon: <VerifiedUser fontSize="large" />, title: 'Secure Payment', desc: '100% secure M-Pesa & Cards.' },
    { icon: <SupportAgent fontSize="large" />, title: '24/7 Support', desc: 'Pharmacists available anytime.' },
    { icon: <LocalOffer fontSize="large" />, title: 'Best Prices', desc: 'Affordable healthcare for all.' },
  ];

  return (
    <Box sx={{ bgcolor: '#fafafa', minHeight: '100vh', pb: 8 }}>
      <Container maxWidth="xl" sx={{ mt: 4 }}>
        
        {/* --- HERO SECTION --- */}
        <Paper 
          elevation={0} 
          sx={{ 
            bgcolor: '#f4f1ea', 
            borderRadius: '32px', 
            overflow: 'hidden', 
            color: '#2c3e50', 
            mb: 8,
            boxShadow: '0 20px 40px rgba(0,0,0, 0.1)',
            display: 'flex', 
            flexDirection: { xs: 'column', md: 'row' }, 
            minHeight: '550px'
          }}
        >
          {/* LEFT: TEXT CONTENT */}
          <Box sx={{ flex: 1, p: { xs: 4, md: 8 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Box sx={{ maxWidth: 550 }}>
              <Typography 
                variant="h2" 
                sx={{ 
                  fontWeight: 800, 
                  lineHeight: 1.1, 
                  fontFamily: '"Playfair Display", serif',
                  mb: 3,
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  color: '#1a1a1a'
                }}
              >
                Premium Health Essentials at your Doorstep
              </Typography>
              
              <Typography variant="body1" sx={{ mb: 5, opacity: 0.8, fontSize: '1.2rem', lineHeight: 1.6, color: '#4a4a4a' }}>
                Our premium pharmacy items are quality vitamin supplements for daily use. Trustworthy, wellness-focused, and high-quality.
              </Typography>

              <Button 
                variant="contained" 
                onClick={handleShopClick}
                endIcon={<ArrowForward />}
                sx={{ 
                  bgcolor: '#034f38', 
                  color: 'white',
                  borderRadius: '50px',
                  px: 5, py: 1.5,
                  fontWeight: 'bold',
                  textTransform: 'none',
                  fontSize: '1.1rem',
                  '&:hover': { bgcolor: '#023e2c', transform: 'scale(1.05)' }
                }}
              >
                Shop Wellness
              </Button>
            </Box>
          </Box>

          {/* RIGHT: IMAGE SECTION */}
          <Box 
            sx={{ 
              flex: 1, 
              position: 'relative',
              minHeight: { xs: '300px', md: '100%' }, 
            }}
          >
             <Box
              component="img"
              src={heroImage} 
              alt="Premium Pharmacy Products"
              sx={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover', 
                display: 'block'
              }}
            />
          </Box>
        </Paper>

        {/* --- FEATURES SECTION --- */}
        <Grid container spacing={4} sx={{ px: { xs: 2, md: 10 }, mb: 10 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Paper 
                elevation={0} 
                sx={{ 
                  p: 4, textAlign: 'center', borderRadius: 4, bgcolor: 'white',
                  height: '100%', transition: '0.3s', border: '1px solid #eee',
                  '&:hover': { transform: 'translateY(-10px)', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }
                }}
              >
                <Box sx={{ mb: 2, color: '#034f38' }}>{feature.icon}</Box>
                <Typography variant="h6" fontWeight="bold" gutterBottom>{feature.title}</Typography>
                <Typography variant="body2" color="text.secondary">{feature.desc}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* --- BLOG SECTION --- */}
      <Box sx={{ bgcolor: 'white', py: 8 }}>
        <Container maxWidth="xl">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 6 }}>
            <Box>
               <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>OUR BLOG</Typography>
               <Typography variant="h4" fontWeight="800" sx={{ fontFamily: '"Playfair Display", serif' }}>Latest Health Insights</Typography>
            </Box>
          </Box>

          <Grid container spacing={4}>
            {BLOG_POSTS.map((post) => (
              <Grid item xs={12} sm={6} md={6} key={post.id}>
                <Card 
                  elevation={0}
                  sx={{ 
                    height: '100%', display: 'flex', flexDirection: 'column',
                    borderRadius: 4, border: '1px solid #eee', overflow: 'hidden',
                    transition: '0.3s',
                    '&:hover': { 
                      transform: 'translateY(-8px)', 
                      boxShadow: '0 12px 24px rgba(0,0,0,0.08)',
                      '& .blog-image': { transform: 'scale(1.05)' }
                    }
                  }}
                >
                  <Box sx={{ overflow: 'hidden', height: 350, cursor: 'pointer' }} onClick={() => handleOpenPost(post)}>
                    <CardMedia
                      className="blog-image"
                      component="img"
                      height="350"
                      image={post.image}
                      alt={post.title}
                      sx={{ transition: 'transform 0.5s ease', objectFit: 'cover' }}
                    />
                  </Box>

                  <CardContent sx={{ flexGrow: 1, p: 4 }}>
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                      <Chip label={post.category} size="small" sx={{ bgcolor: '#e8f5e9', color: '#034f38', fontWeight: 'bold' }} />
                      <Stack direction="row" spacing={0.5} alignItems="center" color="text.secondary">
                        <AccessTime fontSize="small" sx={{ fontSize: 16 }} />
                        <Typography variant="caption">{post.readTime}</Typography>
                      </Stack>
                    </Stack>

                    <Typography 
                      variant="h4" 
                      fontWeight="bold" 
                      gutterBottom 
                      sx={{ lineHeight: 1.3, cursor: 'pointer', fontSize: '1.5rem', '&:hover': { color: '#034f38' } }}
                      onClick={() => handleOpenPost(post)}
                    >
                      {post.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 2, fontSize: '1.1rem' }}>
                      {post.excerpt}
                    </Typography>
                  </CardContent>
                  
                  <Divider sx={{ mx: 3 }} />
                  <CardActions sx={{ p: 3, pt: 2 }}>
                     <Button 
                       endIcon={<ArrowRightAlt />} 
                       onClick={() => handleOpenPost(post)}
                       sx={{ 
                         textTransform: 'none', fontWeight: 'bold', color: '#034f38', p: 0, fontSize: '1rem',
                         '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' }
                       }}
                     >
                       Read Article
                     </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* --- THE FIXED MODAL --- */}
      <Dialog 
        open={open} 
        onClose={handleClosePost}
        scroll="paper"
        maxWidth="md"
        fullWidth
        TransitionComponent={Fade}
        BackdropComponent={Backdrop}
        BackdropProps={{ timeout: 500 }}
      >
        {selectedPost && (
          // By wrapping everything in ONE DialogContent block with zero padding, 
          // the image and the text now share the exact same scrollbar!
          <DialogContent sx={{ p: 0, bgcolor: '#fafafa' }}>
            
            {/* The Image Header */}
            <Box sx={{ position: 'relative' }}>
              <CardMedia
                component="img"
                height={{ xs: 250, md: 350 }} 
                image={selectedPost.image}
                alt={selectedPost.title}
                sx={{ objectFit: 'cover' }}
              />
              <IconButton 
                onClick={handleClosePost}
                sx={{ 
                  position: 'absolute', top: 16, right: 16, 
                  bgcolor: 'rgba(255,255,255,0.9)', 
                  boxShadow: 2,
                  '&:hover': { bgcolor: 'white', transform: 'scale(1.1)' } 
                }}
              >
                <Close />
              </IconButton>
            </Box>

            {/* The Text Content Area */}
            <Box sx={{ p: { xs: 3, md: 6 }, bgcolor: 'white' }}>
              <Chip label={selectedPost.category} color="primary" size="small" sx={{ mb: 2 }} />
              
              <Typography variant="h3" fontWeight="800" sx={{ fontFamily: '"Playfair Display", serif', mb: 3, fontSize: { xs: '2rem', md: '2.5rem' } }}>
                {selectedPost.title}
              </Typography>
              
              <Divider sx={{ mb: 4 }} />

              <div 
                style={{ fontSize: '1.15rem', lineHeight: 1.8, color: '#333' }}
                dangerouslySetInnerHTML={{ __html: selectedPost.content }} 
              />
            </Box>
            
          </DialogContent>
        )}
      </Dialog>
    </Box>
  );
}

export default Home;