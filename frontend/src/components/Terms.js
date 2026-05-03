import React from "react";
import { useSelector } from "react-redux";
function Terms() {

  const theme=useSelector((state)=>state.userData.theme)

  return (
    <div className={`lg:w-[90%] lg:ml-20 h-full p-4  ${theme === 'dark' ? 'bg-[#181818]' : 'bg-[#f3f6f9] '}`} >
      <div className={` p-4 rounded-md  ${theme === 'dark' ? 'bg-[#131313] text-[#FFFFFFCC]' : 'bg-white '}`}>
        <h1
          className={`
        text-center
        text-2xl sm:text-2xl md:text-2xl lg:text-2xl
        py-4
        px-2
        md:py-6 md:px-4
         ${theme === 'dark' ? 'text-[#C2A790]' : 'text-red-500 '}`}
      
        >
          RU-Novel – Terms of Service
        </h1>

        <hr className="bg-gray-800 mt-4" />

        <p className="mt-4">
          Welcome to the RU-Novel platform, which is owned and operated by Not
          Yet Media Ltd., a private company incorporated in Israel, company no.
          516138310 (“RU-Novel”, “we”, “us” or “our”), with registered place
          of business at Paulus Ha-shihi 7, Nazareth, Israel.
        </p>
        <p className="mt-4">
          There are tooltips throughout this document that explain some of the
          more complex terms. Hover over them to see the tooltip (or tap on them
          if you're on mobile). Please note that these tooltips are not a
          binding part of the terms, and are provided for your convenience only.
        </p>
        <p className="mt-4">
          IMPORTANT INFORMATION: These Terms of Service, which include our
          Privacy Policy, DMCA Policy, and Cookie Policy (the "Terms" or this
          “Agreement”, in short) constitute a binding agreement between us and
          you. By accessing our platform at: www.RU-Novel.com (the “Platform”)
          or downloading the RU-Novel mobile application (the “App”), creating
          an Account (as defined below) and using the Platform or the App to
          post various content, including stories, comments and messages, or to
          access and view content (together, the “Services”), you signify your
          acceptance of these Terms.
        </p>
        <p className="mt-4">
          We may update these Terms at any time. We will notify you about such
          updates or changes by posting a notice on the Platform and the App,
          and may send you a notice by e-mail. Your use of the Services
          following any amendment of these Terms will signify your assent to and
          acceptance of the revised Terms. If you do not agree to the Terms,
          your only remedy is to discontinue your use of the Services.
        </p>
        <p className="mt-4">Last updated: September 27th, 2023.</p>

        <p class="ml-4 mt-4">
          <strong>1.MINIMUM AGE</strong>
        </p>
        <p class="ml-4 mt-4">
          If you want to use our Services you have to be at least thirteen (13)
          years old. If we learn that someone under the age of 13 is using the
          Services, we will terminate their Account.
        </p>

        <p class="ml-4 mt-4">
          <strong>2.YOUR ACCOUNT WITH US</strong>
        </p>
        <p class="ml-8 mt-4">
          It is possible to read content created by other users without signing
          up to the Services. In order to use the full range of our Services,
          you need to create an account with us (“Account”). In addition to
          being of the minimum required age to use our Platform or App under
          applicable law, if you are not old enough to have authority to agree
          to our Terms in your country, your parent or guardian must agree to
          our Terms and our Privacy Policy on your behalf.
        </p>

        <p className="ml-8 mt-4 font-bold">Creating an Account</p>
        <p className="ml-8 mt-4">
          2.1.Only individual persons can register to the Platform or App. When
          registering on our Platform or App, you must provide accurate
          information about yourself. You may not use false information or
          impersonate another person or company through your Account. Your
          account is not transferable and so you may not transfer your Account
          to anyone else. It is your sole responsibility to ensure that the
          contact information in your Account is current and accurate. Changes
          to your contact information can be made through the Platform or App.
        </p>

        <p className="ml-8 mt-4">
          2.2.You will be asked to choose a username for your profile. Do not
          choose a username that is in any way offensive, vulgar, or infringes
          someone’s intellectual property rights.
        </p>

        <p className="ml-8 mt-4">
          2.3.You are solely responsible for any activity on your Account, so it
          is important that you keep your Account password secure. You must not
          let anyone else access your Account or do anything else that might
          jeopardize the security of your Account. In the event you become aware
          of or reasonably suspect any breach of security, including, without
          limitation any loss, theft, or other unauthorized access to your
          Account, you must immediately notify us of such breach via our contact
          form at{" "}
         
          . We will not be liable for your losses caused by any unauthorized use
          of your Account.
        </p>

        <p className="ml-8 mt-4">
          2.4.We have no control over your actions or transactions made using
          the Platform. With that in mind, we will have no liability to you or
          to any third-party for any claims or damages that may arise as a
          result of any actions or transactions that you engage in while using
          the Platform.
        </p>

        <p className="ml-4 mt-4">
          We reserve the right to deny your access to the Services immediately
          and with or without cause, including without limitation if we believe
          that you are in breach of these Terms for any reason whatsoever.
        </p>
        <ul className="list-disc ml-4 mt-4">
      <li aria-level="1" className="ml-4">
       <strong> 3.YOUR USE OF THE SERVICES</strong>
        <ol className=" ml-8 mt-2">
          <li aria-level="2" className="ml-4">
            3.1.License.
            <ol className=" ml-8 mt-2">
              <li aria-level="3">Use the Platform and/or the App for your own personal use;</li>
              <li aria-level="3">Install and use the App on a mobile device.</li>
            </ol>
          </li>
          <li aria-level="2" className="ml-4">
            3.2.Our Rights in the Services
            <ol className="list-disc ml-8 mt-2">
              <li aria-level="3">
                We reserve all rights in the Services’ look and feel and in our content
                on the Services, including without limitation, all text, descriptions, products, software,
                graphics, all page headers, button icons, scripts, photos, videos, interactive features, and
                services ("Content") and the trademarks, service marks and logos contained
                therein ("Marks").
              </li>
              <li aria-level="3">
                You may not copy or adapt any portion of our Content or visual design
                elements (including Marks) without our prior express written permission or as set out in this
                clause. Please do not use our Marks in any way that might suggest RU-Novel endorses a
                particular product or service, or that you have a business relationship with RU-Novel.
              </li>
              <li aria-level="3">
                “RU-Novel”, the RU-Novel logo, and other Marks are trademarks
                of RU-Novel or our affiliates’ Marks. All other trademarks, service marks, and logos
                used on our Services are the trademarks, service marks, or logos of their respective owners.
              </li>
              <li aria-level="3">
                RU-Novel may change, terminate, or restrict access to any aspect of the
                Services, at any time, without notice. We can remove any content you post or submit for any
                reason. RU-Novel may access, read, preserve, and disclose any information as we reasonably
                believe is necessary to (i) satisfy any applicable law, regulation, legal process or
                governmental request, (ii) enforce these Terms, including investigation of potential
                violations, (iii) detect, prevent, or otherwise address fraud, security or technical issues,
                (iv) cooperate with law enforcement authorities; (v) respond to user support requests, or
                (vi) protect the rights, property or safety of us, our users or the public.
                <i className="far fa-question-circle ml-2" data-toggle="tooltip" title="Our Platform and Services, as well as our logo and trademarks, belong to us. We can terminate access and remove content from our Platform at any time and for any reason"></i>
              </li>
            </ol>
          </li>
          <li aria-level="2" className="ml-4">
           3.3.Content in the Platform or in the App is provided to you “AS IS” for
            your information and personal use only and may not be used, copied, distributed, transmitted,
            broadcast, displayed, sold, licensed, de-compiled, or otherwise exploited for any other purposes
            whatsoever without our prior written consent.
          </li>
          <li aria-level="2" className="ml-4">
            3.4.You agree not to circumvent, disable or otherwise interfere with security-related
            features of the Services or features that prevent or restrict use or copying of any Content or
            that enforce limitations on use of the Services.
          </li>
          <li aria-level="2" className="ml-4">
            3.5.Notices and Messages. We will provide notices and messages to you 
            either via the services, or sent to the contact information you provided us when registering for 
            the Platform, and you agree to ensure that this contact information is kept up to date from time to time.
          </li>
        </ol>
      </li>
    </ul>
    <ul className="list-decimal ml-4 mt-4">
      <li aria-level="1">
        <strong>4. Your Content belongs to you</strong>. Any content that you create and upload onto the Services is owned by you, and we refer to it as “Your Content” in these Terms. You represent and warrant that you have all necessary rights to Your Content and that you are not infringing or violating any third party’s rights by posting it.
        <ol className="roman-list ml-8 mt-2">
          <li aria-level="2">
            <strong>4.1Rights You Grant RU-Novel</strong>. By posting Your Content, you grant RU-Novel a non-exclusive, worldwide, sub-licensable, revocable license to use, display, promote, edit, reformat, reproduce, publish, distribute, store, and sub-license Your Content on the Services. This allows us to provide the Services, and to promote Your Content or RU-Novel in general, in any formats and through any channels, including any third-party website or advertising medium.
            <ol className="roman-list ml-8 mt-2">
              <li aria-level="3">
                You also grant RU-Novel an irrevocable license to store and copy Your Content for the purposes of backups and internal testing of the services.
              </li>
              <li aria-level="3">
                <strong>4.2Uploading Your Content</strong>. When uploading Your Content, you can choose the genre under which Your Content falls, and select tags applicable for Your Content, such as “Sci-Fi”, “Female Lead”, “Urban”, “Comedy” or many more as offered in the Services. You are also requested to include a content warning and identify whether Your Content contains sexual content, profanity, disturbing content or graphic violence.
              </li>
              <li aria-level="3">
                <strong>4.3Infringing Content</strong>. RU-Novel has great respect for intellectual property rights and is committed to following appropriate legal procedures to remove infringing content from the Platform. Whilst we can remove any content you post or submit for any reason, in any case if Your Content infringes another person’s intellectual property, we will remove it if we receive proper notice, and will notify you if that occurs. You are responsible for Your Content and are liable for all risks related to its publication and display.
              </li>
              <li aria-level="3">
                <strong>4.4Inappropriate or Prohibited Content</strong>. There are certain types of content we do not permit on our Services (for legal reasons or otherwise). We do not permit content that is categorized as erotica or that involves sexual activities involving underage characters. You further agree that you will not post, upload, send or otherwise transmit any content that is abusive, threatening, defamatory, contains hate speech, or is racially, ethnically or otherwise objectionable or offensive in any way or in violation of any other part of the Terms. You also may not post any content that constitutes a breach of any person's privacy or publicity rights, is false or misleading or uses the Services in a manner that is fraudulent or deceptive.
              </li>
              <li aria-level="3">
                <strong>4.5Monitoring and Deletion</strong>. We have the right – but not the obligation – to monitor, censor, edit, modify, delete, and/or remove any and all content posted on the Services (including Your Content) at any time and for any reason. Without limiting the foregoing, we have the right – but not the obligation – to delete any content that we believe, in our sole discretion, does or may violate these Terms, our policies or any law.
              </li>
              <li aria-level="3">
                <strong>4.6Storing of Removed Content</strong>. When we remove content from the Services, it may continue to be stored by us (though will not necessarily be stored), but we may not be able to retrieve the latest copy. Consequently, we encourage you to maintain your own backup of Your Content.
              </li>
              <li aria-level="3">
                <strong>4.7Feedback</strong>. We encourage you to let us know your feedback, suggestions and ideas with respect to our Services, for example via  This can help us improve your experience and our Services. Any unsolicited ideas or other materials you submit to us (not including Your Content) are considered non-confidential and non-proprietary to you. You grant us a non-exclusive, worldwide, royalty-free, irrevocable, sub-licensable, perpetual license to use and publish those ideas and materials for any purpose, without compensation to you.
              </li>
              <li aria-level="3 mt-4">
                RU-Novel has the right to collect, use and store data concerning the usage and operation of the Platform and the Services collected in connection with the Account for any purpose provided that such data is anonymized and does not include information that identifies or provides a reasonable basis to identify a company or an individual.
              </li>
            </ol>
          </li>
        </ol>
      </li>
    </ul>
    <div className="ml-4 mt-4">
      <p>
        <strong>5. COPYRIGHT ISSUES</strong>
      </p>
      <ol className="roman-list ml-8 mt-2">
        <li>
          RU-Novel respects the copyrights of its users and any other person. If you believe that your copyrights are abused on the Services, please send us a written notification in accordance with the provisions specified at: <a href="http://localhost:3000/dmca" className="text-blue-500">http://localhost:3000/dmca</a>. RU-Novel will act in accordance with RU-Novel’s DMCA Notice with regard to any content that is alleged to infringe the copyright of any third party.
        </li>
        <li>
          RU-Novel may report any content and share user identifiable information, if RU-Novel believes, in its sole discretion, that such content is illegal or abusive or may violate any third party rights.
        </li>
      </ol>

      <p className="mt-4">
        <strong>6. REPORTING INAPPROPRIATE AND OBJECTIONABLE CONTENT</strong>
      </p>
      <ol className="roman-list ml-8 mt-2">
        <li>
          If you find that specific content posted to the Services by another user, including a comment, is abusive, contains inappropriate or objectionable content or is otherwise in violation of these Terms, we strongly encourage you to immediately report such content to us [via our built-in reporting features or] by sending a support ticket <a href="http://localhost:3000/support/ticket" className="text-blue-500">http://localhost:3000/support/ticket</a>. In your email, please state the reasons for your concern and provide a link to the content in question.
        </li>
        <li>
          Upon receiving such a report of a possible violation, we investigate the matter within a reasonable time following such report and take such action as we determine to be appropriate, including if we so determine, removing the inappropriate content and terminating access to the services for any user who posted the objectionable content.
        </li>
      </ol>

      <p className="mt-4">
        <strong>7. SERVICE FEES</strong>
      </p>
      <ol className="roman-list ml-8 mt-2">
        <li>
          RU-Novel offers parts of its Services free of charge.
        </li>
        <li>
          RU-Novel also offers fee-based plans for readers and authors. You may use them subject to purchasing one of the Service’s plans, as listed in RU-Novel’s website at: <a href="http://localhost:3000/premium" className="text-blue-500">http://localhost:3000/premium</a>. From time to time, we may change the Services fees, upon reasonable prior notice that we will post on the Services or send you by email.
        </li>
        <li>
          You may pay the fees by using the methods of payments as available, published and updated from time to time on the Services. We currently use PayPal as a third-party payment provider to process payments. PayPal is a third-party service provided by PayPal Holdings, Inc. and is subject to the PayPal User Agreement. If you are located in Israel, the relevant PayPal User Agreement can be found <a href="https://www.paypal.com/il/webapps/mpp/ua/useragreement-full" className="text-blue-500">here</a>; if you are located in the UK, the relevant PayPal User Agreement can be found <a href="https://www.paypal.com/uk/webapps/mpp/ua/useragreement-full" className="text-blue-500">here</a>; if you are located in the USA, the relevant PayPal User Agreement can be found <a href="https://www.paypal.com/us/webapps/mpp/ua/useragreement-full" className="text-blue-500">here</a>, and if you are located elsewhere in the world the relevant PayPal User Agreement for such country or region will apply to your relationship with PayPal.
        </li>
        <li>
          If you use the App, you may also pay the fees via such payment method as stated in the App from time to time (for example the Google Play Store payment processor), in which case the fees may be converted into the currency used in your country. Fees will be regarded as paid only after your payment has been confirmed. The relevant features of the Services will be available to you promptly after you have paid the Service fees. You acknowledge that fees are not refundable.
        </li>
        <li>
          Payments will be required to include applicable taxes.
        </li>
        <li>
          RU-Novel will use its reasonable commercial efforts to have a transaction processed accurately and expeditiously and reimburse you for any excess payment mistakenly charged. However, RU-Novel will not be liable for mistakes, errors, malfunctions and miscalculations made by you, the payment service providers, or other third parties.
        </li>
        <li>
          Upon failure to make any payment or other material breach of these Terms, RU-Novel may remove, disable or terminate the “Premium” feature of your Account. You waive any and all claims against RU-Novel and anyone on RU-Novel’s behalf in connection therewith.
        </li>
        <li>
          <strong>Support of Authors</strong>. Readers that are Account holders may support authors with regular or ad-hoc contributions. For the processing of such contributions we work with Tebex, a third party service provided by Tebex Limited. Tebex will apply their terms as may be enforceable by them from time to time to the processing of such payments. Authors may add a link to their Tebex account on their fiction page to give other users the option to support their work. As an author, you may decide to grant such supporters the right to advanced access to chapters published on the Services, or other rewards as deemed appropriate.
        </li>
      </ol>

      <p className="mt-4">
        <strong>8. THIRD PARTIES' LINKS, WEBSITES, AND SERVICES</strong>
      </p>
      <ol className="roman-list ml-8 mt-2">
        <li>
          The Platform may contain links to third party websites, advertisers, services, special offers, or other events or activities that are not owned or controlled by us. It is important for you to note that we are not affiliated with those websites, that we have no control over those websites, and that we assume no responsibility for the content, privacy policies, or practices of any third-party websites. In addition, we will not and cannot censor or edit the content of any third-party site.
        </li>
        <li>
          If you access any third party's website, service, or content from our Services, you do so at your own risk. YOUR RELATIONSHIP WITH THE THIRD-PARTY SERVICE PROVIDERS ASSOCIATED WITH YOUR THIRD-PARTY ACCOUNTS IS GOVERNED SOLELY BY YOUR AGREEMENT(S) WITH SUCH THIRD-PARTY SERVICE PROVIDERS. Accordingly, we encourage you to be aware when you have left the Services and to read the terms and conditions and privacy policy of each other website that you visit.
        </li>
      </ol>

      <p className="mt-4">
        <strong>9. DISCLAIMER</strong>
      </p>
      <ol className="roman-list ml-8 mt-2">
        <li>
          Each of the subsections below only applies up to the maximum extent permitted under applicable law. Some jurisdictions do not allow the disclaimer of implied warranties or the limitation of liability in contracts, and as a result the contents of this section may not apply to you in full or at all, in certain circumstances. Nothing in this section is intended to limit any rights you may have which may not be lawfully limited.
        </li>
        <li>
          <strong>No warranty.</strong> Your use of our Services and any content is solely at your own risk and discretion. They are provided to you "as is" and "as available". RU-Novel specifically disclaims any implied warranty of merchantability, merchantable quality, fitness for a particular purpose, availability, security, title or non-infringement, and any warranties implied including as a result of any course of dealing or performance.
        </li>
        <li>
          <strong>Responsibility for Content.</strong> All content, whether publicly posted or privately transmitted, is the sole responsibility of the person who originated such content. We may not monitor or control the content posted via the Services and we cannot take responsibility for such content. We do not endorse, support, represent or guarantee the completeness, truthfulness, accuracy, or reliability of any content or communications posted via the Services or endorse any opinions expressed via the Services. You understand that by using the Services, you may be exposed to content that might be offensive, harmful, inaccurate or otherwise inappropriate, or in some cases, postings that have been mislabeled or are otherwise deceptive. Any material you download, view, or otherwise access through the Services is at your own risk. You will be solely responsible for any damage or loss of data that results from the download of any such material.
        </li>
        <li>
          <strong>Release.</strong> When you use the Services, you release RU-Novel from claims, damages, and demands of every kind — known or unknown, suspected or unsuspected, disclosed or undisclosed — that arise out of or are in any way connected with such disputes. If you are a California resident, you waive California Civil Code §1542, which states: "A general release does not extend to claims which the creditor does not know or suspect to exist in his favor at the time of executing the release, which if known by him must have materially affected his settlement with the debtor."
        </li>
        <li>
          <strong>Limitation of Liability.</strong> To the fullest extent permitted by law, we will not be liable for any indirect, incidental, special, consequential, punitive, or exemplary damages arising from or related to your use of the Services or any content. Our total liability to you for all claims arising from or related to your use of the Services or any content will be limited to the amount paid by you for access to the Services in the past twelve months.
        </li>
      </ol>

      <p className="mt-4">
        <strong>10. INDEMNIFICATION</strong>
      </p>
      <ol className="roman-list ml-8 mt-2">
        <li>
          You agree to indemnify, defend, and hold harmless RU-Novel, its affiliates, and their respective officers, directors, employees, agents, and representatives from and against any and all claims, demands, liabilities, losses, expenses, damages, and costs (including reasonable attorneys' fees) arising out of or related to your use of the Services, content you provide, your violation of these Terms or any applicable law, or your infringement of any intellectual property or other right of any person or entity.
        </li>
      </ol>
    </div>

      </div>
    </div>
  );
}

export default Terms;