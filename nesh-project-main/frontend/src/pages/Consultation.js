import React, { useState } from 'react';
import { 
  Container, Paper, TextField, Button, Box, Typography, Avatar, 
  Divider, List, ListItem, Grid, Card, CardActionArea, CardContent 
} from '@mui/material';
import { 
  Send, LocalHospital, Spa, Favorite, Healing, Psychology, 
  MedicalServices, Person 
} from '@mui/icons-material';
import { useAppContext } from '../context/AppContext';

function Consultation() {
  const { chats, sendMessage, user } = useAppContext();
  const [input, setInput] = useState('');

  // Use the logged-in user's name, or default to 'Patient'
  const patientName = user?.name || 'Patient';

  const TOPICS = [
    { label: 'Sexual Health', icon: <Favorite fontSize="large" />, color: '#e91e63', desc: 'Privacy assured' },
    { label: 'Skin & Hair', icon: <Spa fontSize="large" />, color: '#4caf50', desc: 'Rashes, Acne, Care' },
    { label: 'Stomach Issues', icon: <Healing fontSize="large" />, color: '#ff9800', desc: 'Digestion, Ulcers' },
    { label: 'Mental Wellness', icon: <Psychology fontSize="large" />, color: '#9c27b0', desc: 'Anxiety, Sleep' },
    { label: 'General Inquiry', icon: <MedicalServices fontSize="large" />, color: '#2196f3', desc: 'General Questions' },
  ];

  const handleSend = () => {
    if (input.trim()) {
      sendMessage(input, patientName); // Sends REAL name to the pharmacist
      setInput('');
    }
  };

  const handleTopicClick = (topic) => {
    sendMessage(`Hi Doctor, I would like to consult about ${topic.label}.`, patientName);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ color: '#034f38', fontWeight: 'bold' }}>
        Live Pharmacist Consultation
      </Typography>
      
      <Grid container spacing={3}>
        {/* LEFT SIDE: TOPICS */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6" gutterBottom fontWeight="bold">Select a Topic</Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {TOPICS.map((topic) => (
              <Card 
                key={topic.label} elevation={2}
                sx={{ borderRadius: 3, borderLeft: `6px solid ${topic.color}`, transition: '0.3s', '&:hover': { transform: 'translateX(5px)', boxShadow: 4 } }}
              >
                <CardActionArea onClick={() => handleTopicClick(topic)} sx={{ p: 2, display: 'flex', justifyContent: 'flex-start', alignItems: 'center' }}>
                  <Box sx={{ color: topic.color, mr: 2 }}>{topic.icon}</Box>
                  <Box>
                    <Typography variant="subtitle1" fontWeight="bold">{topic.label}</Typography>
                    <Typography variant="caption" color="text.secondary">{topic.desc}</Typography>
                  </Box>
                </CardActionArea>
              </Card>
            ))}
          </Box>
        </Grid>

        {/* RIGHT SIDE: LIVE CHAT WINDOW */}
        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ display: 'flex', flexDirection: 'column', height: '650px', borderRadius: 4, overflow: 'hidden', border: '1px solid #e0e0e0' }}>
            
            <Box sx={{ bgcolor: '#034f38', color: 'white', p: 2, display: 'flex', alignItems: 'center' }}>
              <Avatar sx={{ bgcolor: 'white', color: '#034f38', mr: 2 }}><LocalHospital /></Avatar>
              <Box>
                <Typography variant="h6">Pharmacy Helpdesk</Typography>
                <Typography variant="caption">Connect securely with our clinical staff</Typography>
              </Box>
            </Box>

            <Box sx={{ flexGrow: 1, p: 3, overflowY: 'auto', bgcolor: '#f4f6f8' }}>
              <List>
                {chats.length === 0 && (
                  <Typography align="center" color="text.secondary" sx={{ mt: 5 }}>
                    Send a message to start the consultation. A pharmacist will be with you shortly.
                  </Typography>
                )}
                {chats.map((msg) => {
                  const isMe = msg.sender === patientName;
                  return (
                    <ListItem key={msg.id} sx={{ justifyContent: isMe ? 'flex-end' : 'flex-start', mb: 1 }}>
                      <Paper 
                        elevation={1}
                        sx={{ 
                          p: 2, maxWidth: '75%', borderRadius: 3,
                          bgcolor: isMe ? '#e8f5e9' : 'white', 
                          color: isMe ? '#1b5e20' : 'black',
                          borderTopRightRadius: isMe ? 0 : 12,
                          borderTopLeftRadius: !isMe ? 0 : 12,
                        }}
                      >
                        <Typography variant="caption" display="block" sx={{ mb: 0.5, fontWeight: 'bold', opacity: 0.7 }}>
                          {msg.sender} • {msg.time}
                        </Typography>
                        <Typography variant="body1">{msg.text}</Typography>
                      </Paper>
                    </ListItem>
                  );
                })}
              </List>
            </Box>

            <Divider />
            <Box sx={{ p: 2, bgcolor: 'white', display: 'flex', gap: 1 }}>
              <TextField 
                fullWidth placeholder="Type your message..." variant="outlined" size="small"
                value={input} onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 50 } }}
              />
              <Button 
                variant="contained" endIcon={<Send />} onClick={handleSend} 
                sx={{ bgcolor: '#034f38', borderRadius: 50, px: 3 }}
              >
                Send
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}

export default Consultation;