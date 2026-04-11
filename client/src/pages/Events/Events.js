import React, { useState } from "react";
import { Typography, Grid, Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import PageLayout from "../../components/shared/PageLayout";
import CardContainer from "../../components/shared/CardContainer";
import GradientButton from "../../components/shared/GradientButton";
import FormInput from "../../components/shared/FormInput";

const initialEvents = [
	{
		id: 1,
		title: "Alumni Meetup 2026",
		date: "2026-05-15",
		location: "Main Auditorium",
		description: "Annual alumni gathering with networking and talks."
	},
	{
		id: 2,
		title: "Tech Talk: AI in 2026",
		date: "2026-06-10",
		location: "Online",
		description: "Panel discussion on the future of AI."
	}
];

const Events = () => {
	const [events, setEvents] = useState(initialEvents);
	const [open, setOpen] = useState(false);
	const [form, setForm] = useState({ title: "", date: "", location: "", description: "" });

	const handleOpen = () => setOpen(true);
	const handleClose = () => {
		setOpen(false);
		setForm({ title: "", date: "", location: "", description: "" });
	};
	const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
	const handleSubmit = () => {
		setEvents([
			...events,
			{ ...form, id: events.length + 1 }
		]);
		handleClose();
	};

	return (
		<PageLayout>
			<div className="page-title">Events & Reunions</div>
			<GradientButton sx={{ mb: 3 }} onClick={handleOpen}>
				Add Event
			</GradientButton>
			<Grid container spacing={3} justifyContent="center">
				{events.map((event) => (
					<Grid item xs={12} sm={6} md={4} key={event.id}>
						<CardContainer sx={{ p: 2, minHeight: 180 }}>
							<Typography variant="h6" fontWeight={600} gutterBottom>
								{event.title}
							</Typography>
							<Typography variant="body2" color="text.secondary" gutterBottom>
									{event.date} | {event.location}
								</Typography>
								<Typography variant="body2" color="text.secondary">
									{event.description}
								</Typography>
							</CardContainer>
						</Grid>
					))}
				</Grid>
				<Dialog open={open} onClose={handleClose}>
					<DialogTitle>Add Event</DialogTitle>
					<DialogContent>
						<FormInput label="Title" name="title" value={form.title} onChange={handleChange} required />
						<FormInput label="Date" name="date" value={form.date} onChange={handleChange} type="date" InputLabelProps={{ shrink: true }} required />
						<FormInput label="Location" name="location" value={form.location} onChange={handleChange} required />
						<FormInput label="Description" name="description" value={form.description} onChange={handleChange} multiline rows={3} required />
					</DialogContent>
					<DialogActions>
						<GradientButton onClick={handleSubmit} disabled={!form.title || !form.date || !form.location || !form.description}>
							Submit
						</GradientButton>
						<GradientButton onClick={handleClose} sx={{ background: "#eee", color: "#7b2ff7" }}>
							Cancel
						</GradientButton>
					</DialogActions>
				</Dialog>
			</CardContainer>
		</PageLayout>
	);
};

export default Events;
