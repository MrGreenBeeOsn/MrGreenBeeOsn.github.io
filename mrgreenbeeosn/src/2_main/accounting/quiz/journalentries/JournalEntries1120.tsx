// EnPracticeQuizDPDK.tsx

import React, { useState, useEffect } from 'react';
import EnPracticeQuiz from '../../../../components/quiz/EnPracticeQuiz';

import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';
import EyeIcon from '@/components/view/EyeIcon';
import ViewCounter from '@/components/view/ViewCounter';
import LikeButton from '@/components/like/LikeButton';

interface Question {
	id: number;
	question: string;
	options: string[];
	correctAnswer: number;
	explanation: string;
}

export default function JournalEntries1120(): React.JSX.Element {
	// Danh sách câu hỏi về Accounting cơ bản
	const questions: Question[] = [
		{
			id: 1,
			question: "A company collects $1,500 cash from a customer who previously owed the money on account. What is the correct journal entry?",
			options: [
				"Debit Cash $1,500; Credit Accounts Receivable $1,500",
				"Debit Accounts Receivable $1,500; Credit Cash $1,500",
				"Debit Cash $1,500; Credit Service Revenue $1,500"
			],
			correctAnswer: 0,
			explanation: "Collecting cash from a credit customer increases one asset (Cash is debited) and decreases another asset (Accounts Receivable is credited). Revenue is not recorded again because it was already recognized when the service was performed."
		},
		{
			id: 2,
			question: "A company owes $2,500 in unpaid employee salaries at period-end. What is the adjusting entry?",
			options: [
				"Debit Salaries Expense $2,500; Credit Cash $2,500",
				"Debit Salaries Payable $2,500; Credit Salaries Expense $2,500",
				"Debit Salaries Expense $2,500; Credit Salaries Payable $2,500"
			],
			correctAnswer: 2,
			explanation: "Under accrual accounting, debit Salaries Expense to record the cost and credit Salaries Payable for the unpaid obligation."
		},
		{
			id: 3,
			question: "A company earned $1,000 of the $3,000 unearned revenue that a customer paid in advance last month. What is the correct adjusting entry?",
			options: [
				"Debit Service Revenue $1,000; Credit Unearned Revenue $1,000",
				"Debit Unearned Revenue $1,000; Credit Service Revenue $1,000",
				"Debit Cash $1,000; Credit Service Revenue $1,000"
			],
			correctAnswer: 1,
			explanation: "Once the service is performed, the liability decreases (debit Unearned Revenue) and revenue is officially earned (credit Service Revenue)."
		},
		{
			id: 4,
			question: "A business borrows $10,000 from a bank by signing a 6-month note payable. What is the correct journal entry?",
			options: [
				"Debit Cash $10,000; Credit Notes Payable $10,000",
				"Debit Notes Payable $10,000; Credit Cash $10,000",
				"Debit Cash $10,000; Credit Service Revenue $10,000"
			],
			correctAnswer: 0,
			explanation: "Borrowing money increases the company's Cash (asset, debited) and creates a formal debt obligation (Notes Payable, liability, credited)."
		},
		{
			id: 5,
			question: "A company purchases $5,000 of merchandise inventory for resale, paying in cash (using a perpetual inventory system). What is the correct journal entry?",
			options: [
				"Debit Purchases $5,000; Credit Cash $5,000",
				"Debit Cost of Goods Sold $5,000; Credit Cash $5,000",
				"Debit Inventory $5,000; Credit Cash $5,000"
			],
			correctAnswer: 2,
			explanation: "Under a perpetual inventory system, merchandise bought for resale is recorded directly into the asset account \"Inventory\" (debit), while Cash decreases (credit)."
		},
		{
			id: 6,
			question: "Merchandise costing $700 is sold for $1,200 cash (perpetual system). What is the entry for the cost of the sale?",
			options: [
				"Debit Inventory $700; Credit Cost of Goods Sold $700",
				"Debit Cost of Goods Sold $700; Credit Inventory $700",
				"Debit Cost of Goods Sold $1,200; Credit Inventory $1,200"
			],
			correctAnswer: 1,
			explanation: "Debit Cost of Goods Sold and credit Inventory at the original cost ($700) to record the expense and reduce stock."
		},
		{
			id: 7,
			question: "Supplies started at $600, and $200 remain on hand at month-end. What is the adjusting entry?",
			options: [
				"Debit Supplies Expense $400; Credit Supplies $400",
				"Debit Supplies $400; Credit Supplies Expense $400",
				"Debit Supplies Expense $200; Credit Supplies $200"
			],
			correctAnswer: 0,
			explanation: "Since $400 of supplies were used ($600 - $200), debit Supplies Expense and credit Supplies for $400."
		},
		{
			id: 8,
			question: "A company declares and pays $2,000 in cash dividends to its stockholders. What is the correct journal entry?",
			options: [
				"Debit Dividends Expense $2,000; Credit Cash $2,000",
				"Debit Dividends $2,000; Credit Cash $2,000",
				"Debit Cash $2,000; Credit Dividends $2,000"
			],
			correctAnswer: 1,
			explanation: "Dividends are a distribution of earnings to shareholders, not a business expense. Paying dividends increases the Dividends account (debit, which reduces retained earnings) and decreases Cash (credit)."
		},
		{
			id: 9,
			question: "A business issues common stock to investors in exchange for $50,000 cash. What is the correct journal entry?",
			options: [
				"Debit Cash $50,000; Credit Service Revenue $50,000",
				"Debit Common Stock $50,000; Credit Cash $50,000",
				"Debit Cash $50,000; Credit Common Stock $50,000"
			],
			correctAnswer: 2,
			explanation: "Issuing stock brings cash into the business (debit Cash) and increases stockholders' equity (credit Common Stock)."
		},
		{
			id: 10,
			question: "A company estimates $900 of bad debts at year-end (allowance method). What is the adjusting entry?",
			options: [
				"Debit Bad Debt Expense $900; Credit Accounts Receivable $900",
				"Debit Bad Debt Expense $900; Credit Allowance for Doubtful Accounts $900",
				"Debit Allowance for Doubtful Accounts $900; Credit Bad Debt Expense $900"
			],
			correctAnswer: 1,
			explanation: "Under the allowance method, debit Bad Debt Expense and credit Allowance for Doubtful Accounts (a contra-asset account) to record estimated uncollectible accounts."
		}
	];

	return (

		<main className="image image2">
		
			<article>
				
				<h4><HashLink smooth to="/accounting#journal-entries-quiz"><mark className="highlight-tertiary-padding-4-8">Journal Entries Quiz</mark></HashLink></h4>
	
				<header className="quiz-header">
					<h1 className="margin-y-50 text-center">Journal Entries 11-20</h1>
					<p className="subtitle text-center">Test your knowledge of fundamental Accounting Journal Entries</p>
				</header>
	
				{/* This is the content of Accounting Quiz. */}
	
				<EnPracticeQuiz questions={questions} />
	
				<div className="viewcounter">
	
					<div className="post-date no-margin">
						<span>noVEMber 20, 2026 · by 💎GEM ·</span>
					</div>
	
				</div>
	
			</article>
	
		</main>
	);
};